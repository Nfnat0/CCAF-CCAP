/* ==========================================================================
   Semantic-Zoom Interactive Mindmap Controller
   Supports: Zoom presets, slider, Ctrl/Cmd+Wheel, drag-pan, scenario filter,
   keyword search, click-to-expand, and dynamic SVG Bezier connectors.
   ========================================================================== */

(function () {
  'use strict';

  const MindmapEngine = {
    scale: 1.0,
    minScale: 0.52,
    maxScale: 1.85,
    activeScenario: null,
    searchQuery: '',
    onJump: null,
    rootEl: null,
    data: null,

    mount(container, mindmapData, onJumpCallback) {
      this.rootEl = container;
      this.data = mindmapData;
      this.onJump = onJumpCallback;
      this.scale = 1.0;
      this.activeScenario = null;
      this.searchQuery = '';

      this.render();
      this.bindEvents();
      this.applyZoom(1.0);
    },

    getLod(scale) {
      if (scale < 0.8) return 'overview';
      if (scale < 1.25) return 'standard';
      return 'detail';
    },

    getLodLabel(lod) {
      if (lod === 'overview') return 'LOD 1: 全体オーバービュー';
      if (lod === 'standard') return 'LOD 2: トピック＆重要用語';
      return 'LOD 3: 詳細解説＆試験のツボ';
    },

    render() {
      const d = this.data;
      this.rootEl.innerHTML = `
        <div class="mm-shell" id="mm-shell" data-lod="standard">
          <div class="mm-toolbar">
            <div class="mm-toolbar-row">
              <div class="mm-title-block">
                <h1 class="mm-title">${this.esc(d.title)}</h1>
                <span class="mm-lod-pill" id="mm-lod-pill">LOD 2: トピック＆重要用語</span>
              </div>
              <div class="mm-zoom-controls">
                <button type="button" class="mm-btn" id="mm-fit-btn" title="ブラウザ幅に合わせて自動調整">画面フィット</button>
                <button type="button" class="mm-btn" data-preset="0.65">俯瞰 (65%)</button>
                <button type="button" class="mm-btn is-active" data-preset="1.0">標準 (100%)</button>
                <button type="button" class="mm-btn" data-preset="1.42">詳細 (142%)</button>
                <button type="button" class="mm-btn" id="mm-zoom-out" aria-label="縮小">−</button>
                <input type="range" class="mm-slider" id="mm-zoom-slider" min="52" max="185" value="100" aria-label="ズーム倍率">
                <button type="button" class="mm-btn" id="mm-zoom-in" aria-label="拡大">＋</button>
                <span class="mm-zoom-readout" id="mm-zoom-readout">100%</span>
              </div>
            </div>
            <div class="mm-filter-bar">
              <div class="mm-scenario-chips">
                <span class="mm-chip-label">公式シナリオで絞込:</span>
                <button type="button" class="mm-chip is-active" data-scenario="">すべて表示</button>
                ${d.scenarios
                  .map(
                    (sc) =>
                      `<button type="button" class="mm-chip" data-scenario="${this.esc(sc.id)}">${this.esc(sc.short)}</button>`
                  )
                  .join('')}
              </div>
              <input type="search" class="mm-search" id="mm-search" placeholder="概念・API名でハイライト…" aria-label="マインドマップ検索">
            </div>
          </div>

          <div class="mm-viewport" id="mm-viewport">
            <div class="mm-sizer" id="mm-sizer">
              <div class="mm-canvas" id="mm-canvas">
                <svg class="mm-svg-layer" id="mm-svg" aria-hidden="true"></svg>
                <div class="mm-tree">
                  <div class="mm-root-node" id="mm-root-node">
                    <div class="mm-root-kicker">${this.esc(d.code)}</div>
                    <h2 class="mm-root-title">${this.esc(d.hubTitle)}</h2>
                    <div class="mm-root-stats">${d.hubStats}</div>
                  </div>
                  <div class="mm-domains">
                    ${d.domains.map((dom) => this.renderDomain(dom)).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mm-hint-bar">
            <span>操作ヒント: <strong>Ctrl/⌘ + スクロール</strong> または上部の倍率切替で <strong>俯瞰 ⇔ 詳細</strong> が自動変化します。ノードをクリックすると個別展開、ドラッグでパン移動できます。</span>
            <span>全 ${d.domains.length} ドメイン / ${d.domains.reduce((a, b) => a + b.tasks.length, 0)} タスク収録</span>
          </div>
        </div>
      `;
    },

    renderDomain(dom) {
      return `
        <div class="mm-domain-row" data-domain-id="${this.esc(dom.id)}">
          <div class="mm-domain-node" id="mm-dom-${this.esc(dom.id)}" style="--node-color:${dom.color}" data-jump-spread="${this.esc(dom.spreadId)}">
            <div class="mm-domain-head">
              <span class="mm-domain-code">${this.esc(dom.code)}</span>
              <span class="mm-domain-weight">${this.esc(dom.weight)}</span>
            </div>
            <h3 class="mm-domain-title">${this.esc(dom.title)}</h3>
            <p class="mm-domain-summary">${this.esc(dom.summary)}</p>
          </div>
          <div class="mm-tasks">
            ${dom.tasks.map((t) => this.renderTask(t, dom)).join('')}
          </div>
        </div>`;
    },

    renderTask(task, dom) {
      const scenarioAttr = (task.scenarios || []).join(',');
      return `
        <div class="mm-task-node" id="mm-task-${this.esc(task.id)}" data-domain-id="${this.esc(dom.id)}" data-scenarios="${this.esc(scenarioAttr)}" style="--node-color:${dom.color}">
          <div class="mm-task-top">
            <span class="mm-task-id">Task ${this.esc(task.id)}</span>
          </div>
          <div class="mm-task-title">${this.esc(task.title)}</div>
          <div class="mm-task-keywords">
            ${(task.keywords || []).map((kw) => `<span class="mm-kw">${this.esc(kw)}</span>`).join('')}
          </div>
          <div class="mm-task-detail">
            <p class="mm-detail-point">${this.esc(task.detail)}</p>
            <div class="mm-detail-trap"><strong>Exam Trap:</strong> ${this.esc(task.trap)}</div>
            <div class="mm-detail-footer">
              <div class="mm-scenario-tags">
                ${(task.scenarios || []).map((s) => `<span class="mm-stag">${this.esc(s)}</span>`).join('')}
              </div>
              <button type="button" class="mm-jump-btn" data-mm-jump="${this.esc(task.spreadId)}">講義を開く</button>
            </div>
          </div>
        </div>`;
    },

    bindEvents() {
      const shell = this.rootEl.querySelector('#mm-shell');
      const viewport = this.rootEl.querySelector('#mm-viewport');
      const slider = this.rootEl.querySelector('#mm-zoom-slider');

      // Fit to browser viewport width
      shell.querySelector('#mm-fit-btn')?.addEventListener('click', () => {
        this.fitToViewport();
      });

      // Preset buttons
      shell.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.applyZoom(parseFloat(btn.dataset.preset));
        });
      });

      shell.querySelector('#mm-zoom-in')?.addEventListener('click', () => {
        this.applyZoom(this.scale + 0.16);
      });

      shell.querySelector('#mm-zoom-out')?.addEventListener('click', () => {
        this.applyZoom(this.scale - 0.16);
      });

      slider?.addEventListener('input', () => {
        this.applyZoom(parseInt(slider.value, 10) / 100);
      });

      // Ctrl/Cmd + Wheel zoom (normal scroll remains vertical reading)
      viewport.addEventListener(
        'wheel',
        (e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.1 : -0.1;
            this.applyZoom(this.scale + delta);
          }
        },
        { passive: false }
      );

      // Drag to pan
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let scrollLeft = 0;
      let scrollTop = 0;

      viewport.addEventListener('mousedown', (e) => {
        if (e.target.closest('button, input, a')) return;
        dragging = true;
        viewport.classList.add('is-dragging');
        startX = e.pageX - viewport.offsetLeft;
        startY = e.pageY - viewport.offsetTop;
        scrollLeft = viewport.scrollLeft;
        scrollTop = viewport.scrollTop;
      });

      window.addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        viewport.classList.remove('is-dragging');
      });

      viewport.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        e.preventDefault();
        const x = e.pageX - viewport.offsetLeft;
        const y = e.pageY - viewport.offsetTop;
        viewport.scrollLeft = scrollLeft - (x - startX);
        viewport.scrollTop = scrollTop - (y - startY);
      });

      // Click task node to toggle detail in Standard LOD
      shell.querySelectorAll('.mm-task-node').forEach((node) => {
        node.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          node.classList.toggle('is-expanded');
          requestAnimationFrame(() => this.drawEdges());
        });
      });

      // Click domain node to jump to its chapter
      shell.querySelectorAll('.mm-domain-node').forEach((node) => {
        node.addEventListener('dblclick', () => {
          const target = node.dataset.jumpSpread;
          if (target && this.onJump) this.onJump(target);
        });
      });

      // Jump to lecture buttons
      shell.querySelectorAll('[data-mm-jump]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (this.onJump) this.onJump(btn.dataset.mmJump);
        });
      });

      // Scenario filter chips
      shell.querySelectorAll('.mm-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          shell.querySelectorAll('.mm-chip').forEach((c) => c.classList.remove('is-active'));
          chip.classList.add('is-active');
          this.activeScenario = chip.dataset.scenario || null;
          this.applyFilters();
        });
      });

      // Search input
      const searchInput = shell.querySelector('#mm-search');
      searchInput?.addEventListener('input', () => {
        this.searchQuery = searchInput.value.trim().toLowerCase();
        this.applyFilters();
      });
    },

    fitToViewport() {
      const viewport = this.rootEl?.querySelector('#mm-viewport');
      const canvas = this.rootEl?.querySelector('#mm-canvas');
      if (!viewport || !canvas) return;
      const availW = Math.max(320, viewport.clientWidth - 48);
      const naturalW = canvas.offsetWidth || 1260;
      const targetScale = Math.max(this.minScale, Math.min(1.35, availW / naturalW));
      this.applyZoom(targetScale);
      viewport.scrollLeft = 0;
    },

    applyZoom(nextScale) {
      const clamped = Math.max(this.minScale, Math.min(this.maxScale, Math.round(nextScale * 100) / 100));
      this.scale = clamped;

      const shell = this.rootEl.querySelector('#mm-shell');
      const canvas = this.rootEl.querySelector('#mm-canvas');
      const sizer = this.rootEl.querySelector('#mm-sizer');
      const slider = this.rootEl.querySelector('#mm-zoom-slider');
      const readout = this.rootEl.querySelector('#mm-zoom-readout');
      const lodPill = this.rootEl.querySelector('#mm-lod-pill');

      const lod = this.getLod(clamped);
      shell.setAttribute('data-lod', lod);
      lodPill.textContent = this.getLodLabel(lod);

      const pct = Math.round(clamped * 100);
      slider.value = String(pct);
      readout.textContent = `${pct}%`;

      shell.querySelectorAll('[data-preset]').forEach((btn) => {
        const p = parseFloat(btn.dataset.preset);
        btn.classList.toggle('is-active', Math.abs(p - clamped) < 0.08);
      });

      canvas.style.transform = `scale(${clamped})`;

      // Wait one frame for LOD layout height change, then update sizer and SVG edges
      requestAnimationFrame(() => {
        const naturalW = canvas.offsetWidth;
        const naturalH = canvas.offsetHeight;
        sizer.style.width = `${Math.ceil(naturalW * clamped)}px`;
        sizer.style.height = `${Math.ceil(naturalH * clamped)}px`;
        this.drawEdges();
      });
    },

    applyFilters() {
      const shell = this.rootEl.querySelector('#mm-shell');
      const hasFilter = Boolean(this.activeScenario || this.searchQuery);

      shell.querySelectorAll('.mm-task-node').forEach((node) => {
        if (!hasFilter) {
          node.classList.remove('is-dimmed', 'is-highlighted');
          return;
        }
        const scList = (node.dataset.scenarios || '').split(',').filter(Boolean);
        const text = node.textContent.toLowerCase();
        const matchSc = !this.activeScenario || scList.includes(this.activeScenario);
        const matchQ = !this.searchQuery || text.includes(this.searchQuery);
        const match = matchSc && matchQ;

        node.classList.toggle('is-highlighted', match);
        node.classList.toggle('is-dimmed', !match);
      });

      requestAnimationFrame(() => this.drawEdges());
    },

    drawEdges() {
      const canvas = this.rootEl.querySelector('#mm-canvas');
      const svg = this.rootEl.querySelector('#mm-svg');
      const rootNode = this.rootEl.querySelector('#mm-root-node');
      if (!canvas || !svg || !rootNode) return;

      const canvasRect = canvas.getBoundingClientRect();
      const s = this.scale || 1;
      const toLocal = (rect) => ({
        left: (rect.left - canvasRect.left) / s,
        right: (rect.right - canvasRect.left) / s,
        top: (rect.top - canvasRect.top) / s,
        bottom: (rect.bottom - canvasRect.top) / s,
        cy: (rect.top + rect.height / 2 - canvasRect.top) / s
      });

      const rootBox = toLocal(rootNode.getBoundingClientRect());
      let paths = '';

      this.data.domains.forEach((dom) => {
        const domEl = this.rootEl.querySelector(`#mm-dom-${dom.id}`);
        if (!domEl) return;
        const domBox = toLocal(domEl.getBoundingClientRect());

        // Root -> Domain curve
        const x1 = rootBox.right;
        const y1 = rootBox.cy;
        const x2 = domBox.left;
        const y2 = domBox.cy;
        const cx = x1 + (x2 - x1) * 0.52;
        paths += `<path class="mm-edge" stroke="${dom.color}" d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" />`;

        // Domain -> Task curves
        dom.tasks.forEach((task) => {
          const taskEl = this.rootEl.querySelector(`#mm-task-${task.id}`);
          if (!taskEl) return;
          const tBox = toLocal(taskEl.getBoundingClientRect());
          const tx1 = domBox.right;
          const ty1 = domBox.cy;
          const tx2 = tBox.left;
          const ty2 = tBox.cy;
          const tcx = tx1 + (tx2 - tx1) * 0.45;
          const stateCls = taskEl.classList.contains('is-highlighted')
            ? ' is-highlighted'
            : taskEl.classList.contains('is-dimmed')
            ? ' is-dimmed'
            : '';
          paths += `<path class="mm-edge${stateCls}" stroke="${dom.color}" d="M ${tx1} ${ty1} C ${tcx} ${ty1}, ${tcx} ${ty2}, ${tx2} ${ty2}" />`;
        });
      });

      svg.innerHTML = paths;
    },

    esc(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  };

  window.MindmapEngine = MindmapEngine;
})();
