/* ==========================================================================
   Book Engine Controller (Zero-build, works over file:// and http://)
   Features: Full-width No-Scroll Viewport Fit (Default), Red Sheet,
             Text Highlighter, Sticky Notes, Study Log, 3D Flashcards,
             Timed Mock Exam Simulator, Search, TOC, Auto-save
   ========================================================================== */

(function () {
  'use strict';

  const STICKY_META = {
    review: { label: '要復習', color: 'var(--accent)', tabCls: 'sticky-tab-btn--review', pillCls: 'is-sticky-review' },
    important: { label: '重要・頻出', color: 'var(--d4-color)', tabCls: 'sticky-tab-btn--important', pillCls: 'is-sticky-important' },
    mastered: { label: '理解済', color: 'var(--ok-color)', tabCls: 'sticky-tab-btn--mastered', pillCls: 'is-sticky-mastered' }
  };

  const THEME_PRESETS = [
    { id: 'anthropic', name: 'Anthropic', defaultFont: 'editorial', fontLabel: '明朝×ゴシック', paper: '#FAF9F5', ink: '#141413', accent: '#D97757' },
    { id: 'dark',      name: 'ダーク',    defaultFont: 'modern',    fontLabel: 'モダン・ゴシック', paper: '#1C1B19', ink: '#F3F1EA', accent: '#E38464' },
    { id: 'sepia',     name: '文庫セピア', defaultFont: 'bunko',     fontLabel: '文庫・明朝',     paper: '#F7EFE0', ink: '#261C14', accent: '#B85D38' },
    { id: 'swiss',     name: 'スイス白紙', defaultFont: 'technical', fontLabel: 'IBM Plex',       paper: '#FFFFFF', ink: '#111318', accent: '#2B6291' },
    { id: 'forest',    name: 'フォレスト', defaultFont: 'rounded',   fontLabel: '丸ゴシック',     paper: '#F4F8F4', ink: '#16231C', accent: '#357A5B' }
  ];

  const FONT_PRESETS = [
    { id: 'editorial', name: 'エディトリアル',   desc: '明朝見出し × ゴシック本文', family: "'Newsreader', 'Shippori Mincho', serif" },
    { id: 'modern',    name: 'モダン・ゴシック', desc: 'Inter × Noto Sans JP',      family: "'Inter', 'Noto Sans JP', sans-serif" },
    { id: 'bunko',     name: '文庫・明朝',       desc: 'しっぽり明朝（本文も明朝）', family: "'Shippori Mincho', 'Newsreader', serif" },
    { id: 'technical', name: 'テクニカル',       desc: 'IBM Plex Sans JP',          family: "'IBM Plex Sans JP', 'Inter', sans-serif" },
    { id: 'rounded',   name: '丸ゴシック',       desc: 'M PLUS Rounded 1c',         family: "'M PLUS Rounded 1c', 'Inter', sans-serif" }
  ];

  const APPEARANCE_KEY = 'anthropic_reader_appearance_v1';

  const BookEngine = {
    data: null,
    currentIndex: 0,
    answers: {},
    readSpreads: {},
    stickyNotes: {},
    highlights: {}, // { [spreadId]: [{ text, color }] }
    fcMastered: {}, // { [taskId]: true }
    studyLog: {},   // { 'YYYY-MM-DD': minutes }
    fitMode: true,  // Default ON: full browser width + zero outer vertical scroll
    redSheetMode: false,
    stickyFilter: 'all',
    theme: 'anthropic',
    font: 'editorial',
    fontSize: 'md',
    diagramStyle: 'image', // 'image' | 'editorial'

    // Flashcards transient state
    fcDeck: [],
    fcIndex: 0,
    fcFilter: 'all',
    fcFlipped: false,

    // Mock Exam Simulator state
    mockMode: 'practice', // 'practice' | 'exam'
    mockDraftAnswers: {},
    mockFlags: {},
    mockSubmitted: false,
    mockRemainingSec: 48 * 60, // 48 min for 24 Qs (same 2 min/Q pace as real exam)
    mockTimerRunning: false,
    mockTimerHandle: null,

    storageKey: 'anthropic_book_state_v3',
    timerHandle: null,
    pendingSelectionText: '',

    init(bookData) {
      this.data = bookData;
      this.storageKey = `anthropic_book_${bookData.id}_v3`;
      this.loadState();
      this.loadAppearance();
      this.applyAppearance();
      this.applyFitClass();
      this.bindTopbar();
      this.initAppearance();
      this.bindHighlighter();
      this.renderToc();
      this.renderNavDots();
      this.initMobileUX();
      this.bindKeyboard();
      this.bindHashChange();
      this.startStudyTimer();

      const initialIdx = this.resolveHashIndex();
      this.goToSpread(initialIdx !== null ? initialIdx : this.currentIndex, false);
    },

    todayKey() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },

    normalizeDateStr(val) {
      if (!val || typeof val !== 'string') return null;
      const m = val.match(/^(\d{4}-\d{2}-\d{2})/);
      if (m) return m[1];
      const d = new Date(val);
      if (Number.isNaN(d.getTime())) return null;
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    },

    getReadDates(spreadId) {
      const raw = this.readSpreads[spreadId];
      if (!raw) return [];
      const arr = Array.isArray(raw) ? raw : typeof raw === 'string' ? [raw] : raw === true ? [this.todayKey()] : [];
      const unique = Array.from(new Set(arr.map((v) => this.normalizeDateStr(v)).filter(Boolean)));
      unique.sort();
      return unique;
    },

    addReadDate(spreadId, dateStr) {
      const norm = this.normalizeDateStr(dateStr || this.todayKey());
      if (!norm) return;
      const dates = this.getReadDates(spreadId);
      if (!dates.includes(norm)) {
        dates.push(norm);
        dates.sort();
      }
      this.readSpreads[spreadId] = dates;
    },

    removeReadDate(spreadId, dateStr) {
      const dates = this.getReadDates(spreadId).filter((d) => d !== dateStr);
      if (dates.length === 0) delete this.readSpreads[spreadId];
      else this.readSpreads[spreadId] = dates;
    },

    formatShortDate(dateStr) {
      const m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) return dateStr;
      return `${parseInt(m[2], 10)}/${parseInt(m[3], 10)}`;
    },

    loadAppearance() {
      try {
        const raw = localStorage.getItem(APPEARANCE_KEY);
        if (!raw) return;
        const prefs = JSON.parse(raw);
        if (THEME_PRESETS.some((t) => t.id === prefs.theme)) this.theme = prefs.theme;
        if (FONT_PRESETS.some((f) => f.id === prefs.font)) this.font = prefs.font;
        if (['sm', 'md', 'lg'].includes(prefs.fontSize)) this.fontSize = prefs.fontSize;
        if (['image', 'editorial'].includes(prefs.diagramStyle)) this.diagramStyle = prefs.diagramStyle;
      } catch (_) {}
    },

    saveAppearance() {
      try {
        localStorage.setItem(APPEARANCE_KEY, JSON.stringify({
          theme: this.theme,
          font: this.font,
          fontSize: this.fontSize,
          diagramStyle: this.diagramStyle
        }));
      } catch (_) {}
    },

    applyAppearance() {
      const root = document.documentElement;
      root.setAttribute('data-theme', this.theme);
      root.setAttribute('data-font', this.font);
      root.setAttribute('data-font-size', this.fontSize);
      root.setAttribute('data-diagram-style', this.diagramStyle);
    },

    initAppearance() {
      const btn = document.getElementById('btn-appearance');
      const pop = document.getElementById('appearance-popover');
      if (!btn || !pop) return;

      this.renderAppearancePopover();

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !pop.classList.contains('is-open');
        pop.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        btn.classList.toggle('is-active', willOpen);
      });

      document.addEventListener('click', (e) => {
        if (!pop.classList.contains('is-open')) return;
        if (pop.contains(e.target) || btn.contains(e.target)) return;
        pop.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('is-active');
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && pop.classList.contains('is-open')) {
          pop.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          btn.classList.remove('is-active');
        }
      });
    },

    renderAppearancePopover() {
      const pop = document.getElementById('appearance-popover');
      if (!pop) return;

      const themeBtns = THEME_PRESETS.map((t) => {
        const active = this.theme === t.id ? ' is-active' : '';
        return `
          <button type="button" class="ap-theme-btn${active}" data-set-theme="${t.id}">
            <span class="ap-swatch" style="background:${t.paper};color:${t.ink};">
              Aa<span class="ap-swatch-dot" style="background:${t.accent};"></span>
            </span>
            <span class="ap-theme-meta">
              <span class="ap-theme-name">${t.name}</span>
              <span class="ap-theme-sub">${t.fontLabel}</span>
            </span>
          </button>
        `;
      }).join('');

      const fontBtns = FONT_PRESETS.map((f) => {
        const active = this.font === f.id ? ' is-active' : '';
        return `
          <button type="button" class="ap-font-btn${active}" data-set-font="${f.id}">
            <span class="ap-font-sample" style="font-family:${f.family};">${f.name}</span>
            <span class="ap-font-desc">${f.desc}</span>
          </button>
        `;
      }).join('');

      const sizes = [
        { id: 'sm', label: '小' },
        { id: 'md', label: '標準' },
        { id: 'lg', label: '大' }
      ].map((s) => `
        <button type="button" class="ap-size-btn${this.fontSize === s.id ? ' is-active' : ''}" data-set-size="${s.id}">${s.label}</button>
      `).join('');

      const diagramModes = [
        { id: 'image', label: '画像図解（標準）' },
        { id: 'editorial', label: 'エディトリアル図' }
      ].map((m) => `
        <button type="button" class="ap-size-btn${this.diagramStyle === m.id ? ' is-active' : ''}" data-set-diagram="${m.id}">${m.label}</button>
      `).join('');

      pop.innerHTML = `
        <div>
          <div class="ap-section-label"><span>テーマプリセット</span><span>フォント連動</span></div>
          <div class="ap-theme-grid">${themeBtns}</div>
        </div>
        <div>
          <div class="ap-section-label"><span>フォント（個別変更可）</span></div>
          <div class="ap-font-list">${fontBtns}</div>
        </div>
        <div>
          <div class="ap-section-label"><span>文字サイズ</span></div>
          <div class="ap-size-row">${sizes}</div>
        </div>
        <div>
          <div class="ap-section-label"><span>図解スタイル</span><span>テーマ連動可</span></div>
          <div class="ap-size-row">${diagramModes}</div>
        </div>
      `;

      pop.querySelectorAll('[data-set-theme]').forEach((el) => {
        el.addEventListener('click', () => {
          const preset = THEME_PRESETS.find((t) => t.id === el.dataset.setTheme);
          if (!preset) return;
          this.theme = preset.id;
          this.font = preset.defaultFont;
          this.applyAppearance();
          this.saveAppearance();
          this.renderAppearancePopover();
        });
      });

      pop.querySelectorAll('[data-set-font]').forEach((el) => {
        el.addEventListener('click', () => {
          this.font = el.dataset.setFont;
          this.applyAppearance();
          this.saveAppearance();
          this.renderAppearancePopover();
        });
      });

      pop.querySelectorAll('[data-set-size]').forEach((el) => {
        el.addEventListener('click', () => {
          this.fontSize = el.dataset.setSize;
          this.applyAppearance();
          this.saveAppearance();
          this.renderAppearancePopover();
        });
      });

      pop.querySelectorAll('[data-set-diagram]').forEach((el) => {
        el.addEventListener('click', () => {
          this.diagramStyle = el.dataset.setDiagram;
          document.querySelectorAll('.diagram-pair[data-override]').forEach((p) => p.removeAttribute('data-override'));
          this.applyAppearance();
          this.saveAppearance();
          this.renderAppearancePopover();
          this.renderStudyBar();
        });
      });
    },

    startStudyTimer() {
      if (this.timerHandle) clearInterval(this.timerHandle);
      this.timerHandle = setInterval(() => {
        if (document.visibilityState === 'visible') {
          const key = this.todayKey();
          this.studyLog[key] = (this.studyLog[key] || 0) + 1;
          this.saveState();
          if (document.getElementById('study-drawer')?.classList.contains('is-open')) {
            this.renderStudyDrawer();
          }
        }
      }, 60000);
    },

    loadState() {
      try {
        const raw = localStorage.getItem(this.storageKey);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (typeof parsed.currentIndex === 'number') {
          this.currentIndex = Math.max(0, Math.min(parsed.currentIndex, this.data.spreads.length - 1));
        }
        if (parsed.answers && typeof parsed.answers === 'object') this.answers = parsed.answers;
        if (parsed.readSpreads && typeof parsed.readSpreads === 'object') this.readSpreads = parsed.readSpreads;
        if (parsed.stickyNotes && typeof parsed.stickyNotes === 'object') this.stickyNotes = parsed.stickyNotes;
        if (parsed.highlights && typeof parsed.highlights === 'object') this.highlights = parsed.highlights;
        if (parsed.fcMastered && typeof parsed.fcMastered === 'object') this.fcMastered = parsed.fcMastered;
        if (parsed.studyLog && typeof parsed.studyLog === 'object') this.studyLog = parsed.studyLog;
        if (typeof parsed.fitMode === 'boolean') this.fitMode = parsed.fitMode;
      } catch (e) {
        // Ignore storage restrictions
      }
    },

    saveState() {
      try {
        localStorage.setItem(
          this.storageKey,
          JSON.stringify({
            currentIndex: this.currentIndex,
            answers: this.answers,
            readSpreads: this.readSpreads,
            stickyNotes: this.stickyNotes,
            highlights: this.highlights,
            fcMastered: this.fcMastered,
            studyLog: this.studyLog,
            fitMode: this.fitMode
          })
        );
      } catch (e) {
        // Ignore storage restrictions
      }
    },

    resolveHashIndex() {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return null;
      const idxById = this.data.spreads.findIndex((s) => s.id === hash);
      if (idxById >= 0) return idxById;
      const match = hash.match(/^spread-(\d+)$/);
      if (match) {
        const idx = parseInt(match[1], 10);
        if (idx >= 0 && idx < this.data.spreads.length) return idx;
      }
      return null;
    },

    bindHashChange() {
      window.addEventListener('hashchange', () => {
        const idx = this.resolveHashIndex();
        if (idx !== null && idx !== this.currentIndex) {
          this.goToSpread(idx, false);
        }
      });
    },

    applyFitClass() {
      document.body.classList.toggle('mode-fit', this.fitMode);
      const fitBtn = document.getElementById('btn-fit');
      if (fitBtn) {
        fitBtn.classList.toggle('is-active', this.fitMode);
        fitBtn.setAttribute('aria-pressed', String(this.fitMode));
        fitBtn.textContent = this.fitMode ? '1画面フィット' : '縦スクロール';
      }
    },

    toggleFitMode(force) {
      this.fitMode = typeof force === 'boolean' ? force : !this.fitMode;
      this.saveState();
      this.applyFitClass();
      const spread = this.data.spreads[this.currentIndex];
      if (spread?.type === 'mindmap' && window.MindmapEngine) {
        if (this.fitMode) window.MindmapEngine.fitToViewport();
        else window.MindmapEngine.applyZoom(1.0);
      }
    },

    toggleRedSheet(force) {
      this.redSheetMode = typeof force === 'boolean' ? force : !this.redSheetMode;
      document.body.classList.toggle('mode-redsheet', this.redSheetMode);
      const btn = document.getElementById('btn-redsheet');
      if (btn) {
        btn.classList.toggle('is-active', this.redSheetMode);
        btn.setAttribute('aria-pressed', String(this.redSheetMode));
      }
      if (!this.redSheetMode) {
        document.querySelectorAll('.rs-revealed').forEach((el) => el.classList.remove('rs-revealed'));
      }
    },

    bindTopbar() {
      const tocToggle = document.getElementById('btn-toc');
      const tocClose = document.getElementById('btn-toc-close');
      const tocBackdrop = document.getElementById('toc-backdrop');
      const mapBtn = document.getElementById('btn-mindmap');
      const fcBtn = document.getElementById('btn-flashcards');
      const fitBtn = document.getElementById('btn-fit');
      const redBtn = document.getElementById('btn-redsheet');
      const studyBtn = document.getElementById('btn-study-log');
      const studyClose = document.getElementById('btn-study-close');
      const modeBtn = document.getElementById('btn-layout-mode');
      const prevEdge = document.getElementById('btn-edge-prev');
      const nextEdge = document.getElementById('btn-edge-next');
      const resetBtn = document.getElementById('btn-reset-progress');
      const searchInput = document.getElementById('book-search');
      const searchResults = document.getElementById('search-results');

      tocToggle?.addEventListener('click', () => this.toggleToc());
      tocClose?.addEventListener('click', () => this.toggleToc(false));
      tocBackdrop?.addEventListener('click', () => {
        this.toggleToc(false);
        this.toggleStudyDrawer(false);
      });

      studyBtn?.addEventListener('click', () => this.toggleStudyDrawer());
      studyClose?.addEventListener('click', () => this.toggleStudyDrawer(false));

      mapBtn?.addEventListener('click', () => this.goToSpreadById('mindmap'));
      fcBtn?.addEventListener('click', () => this.goToSpreadById('flashcards'));
      fitBtn?.addEventListener('click', () => this.toggleFitMode());
      redBtn?.addEventListener('click', () => this.toggleRedSheet());

      modeBtn?.addEventListener('click', () => {
        const isSingle = document.body.classList.toggle('mode-single');
        modeBtn.textContent = isSingle ? '見開き表示' : '単ページ';
        modeBtn.setAttribute('aria-pressed', String(isSingle));
      });

      prevEdge?.addEventListener('click', () => this.goToSpread(this.currentIndex - 1));
      nextEdge?.addEventListener('click', () => this.goToSpread(this.currentIndex + 1));

      resetBtn?.addEventListener('click', () => {
        if (window.confirm('演習回答・読了記録・付箋・マーカー・フラッシュカード習得履歴をすべてリセットしますか？')) {
          this.answers = {};
          this.readSpreads = {};
          this.stickyNotes = {};
          this.highlights = {};
          this.fcMastered = {};
          this.studyLog = {};
          this.mockDraftAnswers = {};
          this.mockFlags = {};
          this.mockSubmitted = false;
          this.saveState();
          this.renderToc();
          this.renderCurrentSpread();
          this.renderStudyDrawer();
        }
      });

      if (searchInput && searchResults) {
        searchInput.addEventListener('input', () => {
          const q = searchInput.value.trim().toLowerCase();
          if (q.length < 2) {
            searchResults.classList.remove('is-open');
            searchResults.innerHTML = '';
            return;
          }
          this.renderSearchResults(q, searchResults);
        });

        document.addEventListener('click', (e) => {
          if (!e.target.closest('.topbar-search-wrap')) {
            searchResults.classList.remove('is-open');
          }
        });
      }
    },

    /* ========================================================================
       Text Highlighter (Drag-to-Mark in Lecture Pages)
       ======================================================================== */
    bindHighlighter() {
      const pop = document.getElementById('hl-popover');
      if (!pop) return;

      document.addEventListener('mouseup', (e) => {
        if (e.target.closest('#hl-popover')) return;
        const spread = this.data.spreads[this.currentIndex];
        if (!spread || spread.type === 'mindmap' || spread.type === 'flashcards') {
          pop.classList.remove('is-open');
          return;
        }
        const sel = window.getSelection();
        const text = sel ? sel.toString().trim() : '';
        if (text.length < 2 || text.length > 260) {
          pop.classList.remove('is-open');
          return;
        }
        const anchorEl = sel.anchorNode?.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode;
        if (!anchorEl || !anchorEl.closest('.page-body') || anchorEl.closest('pre, button, input, textarea')) {
          pop.classList.remove('is-open');
          return;
        }
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        this.pendingSelectionText = text;
        pop.style.left = `${rect.left + rect.width / 2}px`;
        pop.style.top = `${Math.max(66, rect.top)}px`;
        pop.classList.add('is-open');
      });

      pop.querySelectorAll('[data-hl-color]').forEach((btn) => {
        btn.addEventListener('mousedown', (e) => e.preventDefault());
        btn.addEventListener('click', () => {
          const color = btn.dataset.hlColor;
          const spread = this.data.spreads[this.currentIndex];
          if (spread && this.pendingSelectionText) {
            const list = this.highlights[spread.id] || [];
            if (!list.some((h) => h.text === this.pendingSelectionText)) {
              list.push({ text: this.pendingSelectionText, color });
              this.highlights[spread.id] = list;
              this.saveState();
              this.applySavedHighlights();
            }
          }
          window.getSelection()?.removeAllRanges();
          pop.classList.remove('is-open');
        });
      });
    },

    applySavedHighlights() {
      const spread = this.data.spreads[this.currentIndex];
      const host = document.getElementById('spread-host');
      if (!spread || !host) return;
      const list = this.highlights[spread.id] || [];
      if (list.length === 0) return;

      host.querySelectorAll('.page-body').forEach((bodyEl) => {
        list.forEach((hl) => {
          this.highlightTextInElement(bodyEl, hl.text, hl.color);
        });
      });

      host.querySelectorAll('mark.user-hl').forEach((mark) => {
        if (mark.dataset.bound) return;
        mark.dataset.bound = '1';
        mark.title = 'クリックでマーカーを解除';
        mark.addEventListener('click', (e) => {
          e.stopPropagation();
          const txt = mark.textContent;
          const cur = this.highlights[spread.id] || [];
          this.highlights[spread.id] = cur.filter((h) => h.text !== txt);
          if (this.highlights[spread.id].length === 0) delete this.highlights[spread.id];
          this.saveState();
          const parent = mark.parentNode;
          if (parent) {
            parent.replaceChild(document.createTextNode(txt), mark);
            parent.normalize();
          }
        });
      });
    },

    highlightTextInElement(root, searchText, color) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p || p.closest('pre, script, style, mark.user-hl, button, svg')) {
            return NodeFilter.FILTER_REJECT;
          }
          return node.nodeValue && node.nodeValue.includes(searchText)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
        }
      });
      const node = walker.nextNode();
      if (!node) return;
      const idx = node.nodeValue.indexOf(searchText);
      if (idx === -1) return;
      const before = node.nodeValue.slice(0, idx);
      const match = node.nodeValue.slice(idx, idx + searchText.length);
      const after = node.nodeValue.slice(idx + searchText.length);
      const frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      const mark = document.createElement('mark');
      mark.className = `user-hl user-hl--${color}`;
      mark.textContent = match;
      frag.appendChild(mark);
      if (after) frag.appendChild(document.createTextNode(after));
      node.parentNode.replaceChild(frag, node);
    },

    toggleToc(force) {
      const drawer = document.getElementById('toc-drawer');
      const backdrop = document.getElementById('toc-backdrop');
      if (!drawer || !backdrop) return;
      const open = typeof force === 'boolean' ? force : !drawer.classList.contains('is-open');
      if (open) document.getElementById('study-drawer')?.classList.remove('is-open');
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
    },

    toggleStudyDrawer(force) {
      const drawer = document.getElementById('study-drawer');
      const backdrop = document.getElementById('toc-backdrop');
      if (!drawer || !backdrop) return;
      const open = typeof force === 'boolean' ? force : !drawer.classList.contains('is-open');
      if (open) {
        document.getElementById('toc-drawer')?.classList.remove('is-open');
        this.renderStudyDrawer();
      }
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
    },

    bindKeyboard() {
      document.addEventListener('keydown', (e) => {
        const tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) {
          if (e.key === 'Escape') {
            e.target.blur();
            document.getElementById('search-results')?.classList.remove('is-open');
          }
          return;
        }
        const curSpread = this.data.spreads[this.currentIndex];
        if (curSpread?.type === 'flashcards' && e.code === 'Space') {
          e.preventDefault();
          this.fcFlipped = !this.fcFlipped;
          document.getElementById('fc-card')?.classList.toggle('is-flipped', this.fcFlipped);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.goToSpread(this.currentIndex + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.goToSpread(this.currentIndex - 1);
        } else if (e.key === 'm' || e.key === 'M') {
          this.goToSpreadById('mindmap');
        } else if (e.key === 't' || e.key === 'T') {
          this.toggleToc();
        } else if (e.key === 'l' || e.key === 'L') {
          this.toggleStudyDrawer();
        } else if (e.key === 'f' || e.key === 'F') {
          this.toggleFitMode();
        } else if (e.key === 'r' || e.key === 'R') {
          this.toggleRedSheet();
        } else if (e.key === '/') {
          e.preventDefault();
          document.getElementById('book-search')?.focus();
        } else if (e.key === 'Escape') {
          this.toggleToc(false);
          this.toggleStudyDrawer(false);
          document.getElementById('hl-popover')?.classList.remove('is-open');
        }
      });
    },

    renderToc() {
      const list = document.getElementById('toc-list');
      if (!list) return;
      let lastGroup = '';
      let html = '';

      this.data.spreads.forEach((spread, idx) => {
        if (spread.group && spread.group !== lastGroup) {
          html += `<div class="toc-group-label">${this.escapeHtml(spread.group)}</div>`;
          lastGroup = spread.group;
        }
        const pageLabel = spread.type === 'mindmap'
          ? 'MAP'
          : spread.type === 'flashcards'
          ? 'CARD'
          : spread.pages
          ? `p.${spread.pages[0]}`
          : `${idx + 1}`;
        const dotColor = spread.domainColor || 'var(--accent)';
        const readDates = this.getReadDates(spread.id);
        const readCount = readDates.length;
        const lastRead = readCount > 0 ? this.formatShortDate(readDates[readCount - 1]) : '';
        const sticky = this.stickyNotes[spread.id];
        const stickyColor = sticky && STICKY_META[sticky.color] ? STICKY_META[sticky.color].color : '';

        html += `
          <button class="toc-item ${idx === this.currentIndex ? 'is-current' : ''}" data-spread-idx="${idx}" type="button">
            <span class="toc-dot" style="background:${dotColor}"></span>
            <span class="toc-page-num">${pageLabel}</span>
            <span>${this.escapeHtml(spread.title)}</span>
            <span class="toc-item-badge">
              ${stickyColor ? `<span class="toc-sticky-dot" style="background:${stickyColor}" title="付箋あり"></span>` : ''}
              ${readCount > 0 ? `<span class="toc-read-date" title="読了履歴: ${readDates.join(', ')}">${readCount > 1 ? `${readCount}回 ` : ''}${lastRead}</span>` : ''}
            </span>
          </button>`;
      });

      list.innerHTML = html;
      list.querySelectorAll('.toc-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.goToSpread(parseInt(btn.dataset.spreadIdx, 10));
          this.toggleToc(false);
        });
      });
    },

    renderNavDots() {
      const wrap = document.getElementById('nav-dots');
      if (!wrap) return;
      wrap.innerHTML = this.data.spreads
        .map((s, i) => {
          const extra = s.type === 'mindmap' ? ' nav-dot--map' : '';
          return `<button class="nav-dot${extra}" data-spread-idx="${i}" title="${this.escapeHtml(s.title)}" aria-label="${this.escapeHtml(s.title)}" type="button"></button>`;
        })
        .join('');

      wrap.querySelectorAll('.nav-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          this.goToSpread(parseInt(dot.dataset.spreadIdx, 10));
        });
      });
    },

    renderSearchResults(query, container) {
      const matches = [];
      this.data.spreads.forEach((spread, idx) => {
        const plainLeft = this.stripHtml(spread.left || '');
        const plainRight = this.stripHtml(spread.right || '');
        const noteText = this.stickyNotes[spread.id]?.note || '';
        const quizText = (spread.quizzes || [])
          .map((q) => `${q.stem} ${q.explanation} ${(q.options || []).join(' ')}`)
          .join(' ');
        const haystack = `${spread.title} ${spread.group || ''} ${plainLeft} ${plainRight} ${quizText} ${noteText}`.toLowerCase();
        const pos = haystack.indexOf(query);
        if (pos !== -1) {
          const start = Math.max(0, pos - 32);
          const snippet = haystack.slice(start, pos + 96).replace(/\s+/g, ' ');
          matches.push({ idx, spread, snippet });
        }
      });

      if (matches.length === 0) {
        container.innerHTML = `<div style="padding:14px;font-size:0.84rem;color:var(--ink-secondary)">一致する項目が見つかりませんでした。</div>`;
      } else {
        container.innerHTML = matches
          .slice(0, 12)
          .map(
            (m) => `
          <button class="search-result-item" data-spread-idx="${m.idx}" type="button">
            <div class="search-result-meta">${this.escapeHtml(m.spread.group || 'CCAF')}</div>
            <div class="search-result-title">${this.escapeHtml(m.spread.title)}</div>
            <div class="search-result-snippet">…${this.escapeHtml(m.snippet)}…</div>
          </button>`
          )
          .join('');
        container.querySelectorAll('.search-result-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.goToSpread(parseInt(btn.dataset.spreadIdx, 10));
            container.classList.remove('is-open');
          });
        });
      }
      container.classList.add('is-open');
    },

    goToSpread(index, updateHash = true) {
      if (index < 0 || index >= this.data.spreads.length) return;
      this.currentIndex = index;
      this.saveState();
      this.renderCurrentSpread();

      const spread = this.data.spreads[index];
      if (updateHash && spread.id) {
        history.replaceState(null, '', `#${spread.id}`);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    goToSpreadById(id) {
      const idx = this.data.spreads.findIndex((s) => s.id === id);
      if (idx >= 0) this.goToSpread(idx);
    },

    getLectureProgressText(spread) {
      if (!spread || spread.type || spread.id === 'cover') return null;
      const spreads = this.data?.spreads || [];
      const lectures = spreads.filter((s) => !s.type && s.id !== 'cover');
      const lecPos = lectures.findIndex((s) => s.id === spread.id);
      if (lecPos < 0) return null;

      let nextQuizIdx = -1;
      for (let i = this.currentIndex + 1; i < spreads.length; i++) {
        const s = spreads[i];
        if (s.type === 'quiz' || s.type === 'mock' || s.isMockExam) {
          nextQuizIdx = i;
          break;
        }
      }

      const lecLabel = `講義 ${lecPos + 1} / ${lectures.length}`;
      if (nextQuizIdx < 0) return { lecLabel, nextLabel: '', nextTitle: '' };

      const nextSpread = spreads[nextQuizIdx];
      const diff = nextQuizIdx - this.currentIndex;
      const isMock = nextSpread.type === 'mock' || Boolean(nextSpread.isMockExam);
      const targetName = isMock ? '模擬試験' : '演習';
      const nextLabel = diff === 1 ? `次は${targetName}` : `${targetName}まであと ${diff}`;
      return { lecLabel, nextLabel, nextTitle: nextSpread.title || '' };
    },

    renderStudyBar() {
      const bar = document.getElementById('page-study-bar');
      const editor = document.getElementById('sticky-editor-card');
      const spread = this.data.spreads[this.currentIndex];
      if (!bar || !editor || !spread) return;

      const today = this.todayKey();
      const readDates = this.getReadDates(spread.id);
      const readToday = readDates.includes(today);
      const sticky = this.stickyNotes[spread.id];
      const meta = sticky ? STICKY_META[sticky.color] : null;
      const hlCount = (this.highlights[spread.id] || []).length;

      const visibleDates = readDates.length > 4 ? readDates.slice(-4) : readDates;
      const hiddenCount = readDates.length - visibleDates.length;

      const hasQuizzes = Array.isArray(spread.quizzes) && spread.quizzes.length > 0;
      const answeredInSpread = hasQuizzes
        ? spread.quizzes.filter((q) => typeof this.answers[q.id] === 'number' || typeof this.mockDraftAnswers[q.id] === 'number').length
        : 0;
      const lecProg = this.getLectureProgressText(spread);
      const hasDiagrams = Boolean(
        window.EDITORIAL_DIAGRAMS &&
        ((spread.left || '') + (spread.right || '')).includes('diagram-card--media')
      );
      const isEdMode = this.diagramStyle === 'editorial';

      bar.innerHTML = `
        <div class="study-bar-group">
          <button type="button" class="study-pill-btn ${readToday ? 'is-read' : ''}" id="btn-toggle-read" title="${readToday ? 'タップで今日分を取り消し' : 'タップで今日の日付を記録'}">
            ${readToday ? `✓ 今日読んだ (${this.formatShortDate(today)})` : `＋ 今日読んだ (${this.formatShortDate(today)})`}
          </button>
          <button type="button" class="study-pill-btn study-pill-btn--icon" id="btn-add-custom-date" title="別の日付を追加・履歴を編集">📅</button>
          <span class="read-date-picker-inline" id="read-date-picker-inline">
            <input type="date" class="read-date-input" id="input-read-date" value="${today}" max="${today}">
            <button type="button" class="study-pill-btn is-read" id="btn-commit-read-date">追加</button>
          </span>
          ${readDates.length > 0 ? `
            <div class="read-date-chips" aria-label="読了日付履歴">
              <span class="read-count-tag">${readDates.length}回</span>
              ${hiddenCount > 0 ? `<span class="read-date-more" title="${readDates.join(', ')}">+${hiddenCount}</span>` : ''}
              ${visibleDates
                .map(
                  (d) =>
                    `<span class="read-date-chip" title="${d}">${this.formatShortDate(d)}<button type="button" class="read-date-del" data-del-date="${d}" aria-label="${d} の記録を削除">×</button></span>`
                )
                .join('')}
            </div>` : ''}
        </div>
        <div class="study-bar-group">
          ${lecProg ? `<span class="lecture-pace-meta" title="${this.escapeHtml(lecProg.nextTitle)}"><span>${lecProg.lecLabel}</span>${lecProg.nextLabel ? `<span class="lecture-pace-sep">·</span><span>${lecProg.nextLabel}</span>` : ''}</span>` : ''}
          ${hasDiagrams ? `<button type="button" class="study-pill-btn ${isEdMode ? 'is-ed-mode' : ''}" id="btn-toggle-diagram-style" title="このページの図解表示を画像 / エディトリアル図で切替">${isEdMode ? '▤ 図: テキスト' : '🖼 図: 画像'}</button>` : ''}
          ${hasQuizzes ? `<button type="button" class="study-pill-btn study-pill-btn--reset" id="btn-reset-spread-quiz" ${answeredInSpread === 0 ? 'disabled' : ''} title="この演習ページの選択肢をすべてリセット">↺ 選択肢リセット${answeredInSpread > 0 ? ` (${answeredInSpread}/${spread.quizzes.length})` : ''}</button>` : ''}
          <button type="button" class="study-pill-btn ${meta ? meta.pillCls : ''}" id="btn-toggle-sticky">
            ${meta ? `付箋: ${meta.label}${sticky.note ? '（メモあり）' : ''}` : '＋ 付箋・メモ'}
          </button>
          ${hlCount > 0 ? `<span style="font-size:0.72rem;color:var(--ink-secondary)">マーカー ${hlCount}件</span>` : ''}
        </div>
      `;

      const activeColor = sticky?.color || 'review';
      editor.innerHTML = `
        <div class="sticky-editor-row">
          <div class="sticky-color-picker">
            <span style="font-size:0.74rem;font-weight:700;color:var(--ink-primary)">付箋カラー:</span>
            <button type="button" class="sticky-color-btn ${activeColor === 'review' ? 'is-active' : ''}" data-color="review">要復習</button>
            <button type="button" class="sticky-color-btn ${activeColor === 'important' ? 'is-active' : ''}" data-color="important">重要・頻出</button>
            <button type="button" class="sticky-color-btn ${activeColor === 'mastered' ? 'is-active' : ''}" data-color="mastered">理解済</button>
          </div>
          <div style="display:flex;gap:6px">
            ${sticky ? '<button type="button" class="topbar-btn" id="btn-sticky-delete">付箋をはがす</button>' : ''}
            <button type="button" class="topbar-btn topbar-btn--accent" id="btn-sticky-save">保存</button>
            <button type="button" class="topbar-btn" id="btn-sticky-close">閉じる</button>
          </div>
        </div>
        <textarea class="sticky-textarea" id="sticky-textarea" placeholder="この見開きの気づき・覚え方・弱点メモを残せます…">${this.escapeHtml(sticky?.note || '')}</textarea>
      `;

      editor.classList.remove('is-open');

      bar.querySelector('#btn-toggle-read')?.addEventListener('click', () => {
        if (readToday) this.removeReadDate(spread.id, today);
        else this.addReadDate(spread.id, today);
        this.saveState();
        this.renderStudyBar();
        this.renderToc();
      });

      const pickerWrap = bar.querySelector('#read-date-picker-inline');
      bar.querySelector('#btn-add-custom-date')?.addEventListener('click', () => {
        pickerWrap?.classList.toggle('is-open');
      });

      bar.querySelector('#btn-commit-read-date')?.addEventListener('click', () => {
        const val = bar.querySelector('#input-read-date')?.value;
        if (!val) return;
        this.addReadDate(spread.id, val);
        this.saveState();
        this.renderStudyBar();
        this.renderToc();
      });

      bar.querySelectorAll('[data-del-date]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.removeReadDate(spread.id, btn.dataset.delDate);
          this.saveState();
          this.renderStudyBar();
          this.renderToc();
        });
      });

      bar.querySelector('#btn-toggle-diagram-style')?.addEventListener('click', () => {
        this.diagramStyle = this.diagramStyle === 'editorial' ? 'image' : 'editorial';
        document.querySelectorAll('.diagram-pair[data-override]').forEach((el) => el.removeAttribute('data-override'));
        this.applyAppearance();
        this.saveAppearance();
        this.renderAppearancePopover();
        this.renderStudyBar();
      });

      bar.querySelector('#btn-reset-spread-quiz')?.addEventListener('click', () => {
        if (!hasQuizzes) return;
        spread.quizzes.forEach((q) => {
          delete this.answers[q.id];
          delete this.mockDraftAnswers[q.id];
          delete this.mockFlags[q.id];
        });
        if (spread.type === 'mock') {
          this.mockSubmitted = false;
        }
        this.saveState();
        this.renderCurrentSpread();
      });

      bar.querySelector('#btn-toggle-sticky')?.addEventListener('click', () => {
        editor.classList.toggle('is-open');
        if (editor.classList.contains('is-open')) editor.querySelector('#sticky-textarea')?.focus();
      });

      let chosenColor = activeColor;
      editor.querySelectorAll('.sticky-color-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          chosenColor = btn.dataset.color;
          editor.querySelectorAll('.sticky-color-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
        });
      });

      editor.querySelector('#btn-sticky-save')?.addEventListener('click', () => {
        const note = editor.querySelector('#sticky-textarea')?.value.trim() || '';
        this.stickyNotes[spread.id] = { color: chosenColor, note, updatedAt: new Date().toISOString() };
        this.saveState();
        this.renderStudyBar();
        this.renderStickyEdgeTab();
        this.renderToc();
      });

      editor.querySelector('#btn-sticky-delete')?.addEventListener('click', () => {
        delete this.stickyNotes[spread.id];
        this.saveState();
        this.renderStudyBar();
        this.renderStickyEdgeTab();
        this.renderToc();
      });

      editor.querySelector('#btn-sticky-close')?.addEventListener('click', () => {
        editor.classList.remove('is-open');
      });
    },

    mountEditorialDiagrams(host) {
      const lib = window.EDITORIAL_DIAGRAMS;
      if (!lib || !host) return;
      host.querySelectorAll('.diagram-card--media').forEach((card) => {
        if (card.closest('.diagram-pair')) return;
        const img = card.querySelector('.diagram-img');
        if (!img) return;
        let key = img.dataset.diagramKey || '';
        if (!key) {
          const src = img.getAttribute('src') || '';
          const m = src.match(/assets\/diagrams\/([^/]+)\.(?:webp|png|jpe?g)$/i);
          if (m) key = m[1];
        }
        const edHtml = key ? lib[key] : null;
        if (!edHtml) return;

        const pair = document.createElement('div');
        pair.className = 'diagram-pair';
        card.parentNode.insertBefore(pair, card);
        pair.appendChild(card);

        // Quick per-diagram switch button on image card
        const toEdBtn = document.createElement('button');
        toEdBtn.type = 'button';
        toEdBtn.className = 'diagram-mode-pill';
        toEdBtn.title = 'この図をエディトリアル図へ切替';
        toEdBtn.textContent = '⇄ テキスト図';
        toEdBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          pair.setAttribute('data-override', 'editorial');
        });
        card.appendChild(toEdBtn);

        const wrap = document.createElement('div');
        wrap.className = 'diagram-editorial-alt';
        wrap.innerHTML = edHtml;
        const caption = card.querySelector('.diagram-caption');
        const edBox = wrap.querySelector('.ed-diagram');
        if (caption && edBox && !edBox.querySelector('.diagram-caption')) {
          edBox.appendChild(caption.cloneNode(true));
        }

        // Quick per-diagram switch button on editorial card
        const toImgBtn = document.createElement('button');
        toImgBtn.type = 'button';
        toImgBtn.className = 'diagram-mode-pill diagram-mode-pill--ed';
        toImgBtn.title = 'この図を画像図解へ切替';
        toImgBtn.textContent = '⇄ 画像図';
        toImgBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          pair.setAttribute('data-override', 'image');
        });
        if (edBox) edBox.appendChild(toImgBtn);

        pair.appendChild(wrap);
      });
    },

    renderStickyEdgeTab() {
      const host = document.getElementById('spread-host');
      if (!host) return;
      host.querySelector('.sticky-edge-tabs')?.remove();

      const spread = this.data.spreads[this.currentIndex];
      const sticky = spread ? this.stickyNotes[spread.id] : null;
      if (!sticky || !STICKY_META[sticky.color]) return;

      const meta = STICKY_META[sticky.color];
      const tabs = document.createElement('div');
      tabs.className = 'sticky-edge-tabs';
      tabs.innerHTML = `<button type="button" class="sticky-tab-btn ${meta.tabCls}" title="${this.escapeHtml(sticky.note || meta.label)}">${meta.label}</button>`;
      tabs.querySelector('button').addEventListener('click', () => {
        document.getElementById('sticky-editor-card')?.classList.toggle('is-open');
      });
      host.appendChild(tabs);
    },

    renderCurrentSpread() {
      const spread = this.data.spreads[this.currentIndex];
      const host = document.getElementById('spread-host');
      if (!host || !spread) return;

      const isMap = spread.type === 'mindmap';
      document.body.classList.toggle('is-mindmap-view', isMap);
      this.renderStudyBar();

      const domainStyle = spread.domainColor
        ? `--domain-color:${spread.domainColor};--domain-soft:${spread.domainSoft || 'var(--accent-soft)'};`
        : '';

      if (isMap) {
        host.innerHTML = `
          <article class="spread spread--fullpage" style="${domainStyle}">
            <div id="mindmap-root"></div>
          </article>`;
        if (window.MindmapEngine && window.MINDMAP_DATA) {
          window.MindmapEngine.mount(document.getElementById('mindmap-root'), window.MINDMAP_DATA, (targetId) => {
            this.goToSpreadById(targetId);
          });
          if (this.fitMode) {
            requestAnimationFrame(() => window.MindmapEngine.fitToViewport());
          }
        }
      } else if (spread.type === 'flashcards') {
        host.innerHTML = this.renderFlashcardsSpreadHtml(spread, domainStyle);
        this.initFlashcardsDeck(host);
      } else if (spread.type === 'quiz' || spread.type === 'mock') {
        host.innerHTML = this.renderQuizSpreadHtml(spread, domainStyle);
        this.bindQuizInteractions(host, spread);
      } else {
        const leftPageNum = spread.pages ? spread.pages[0] : this.currentIndex * 2 + 1;
        const rightPageNum = spread.pages ? spread.pages[1] : this.currentIndex * 2 + 2;
        host.innerHTML = `
          <article class="spread" style="${domainStyle}">
            <section class="page page-left">
              <div class="page-body">${spread.left || ''}</div>
              <div class="page-folio"><span>${leftPageNum}</span></div>
            </section>
            <section class="page page-right">
              <div class="page-body">${spread.right || ''}</div>
              <div class="page-folio"><span>${rightPageNum}</span></div>
            </section>
          </article>`;
      }

      this.renderStickyEdgeTab();
      this.mountEditorialDiagrams(host);
      this.applySavedHighlights();

      // Bind Red Sheet individual reveal click
      host.querySelectorAll('.page-body strong, .page-body code:not(pre code)').forEach((el) => {
        el.addEventListener('click', (e) => {
          if (!this.redSheetMode) return;
          e.stopPropagation();
          el.classList.toggle('rs-revealed');
        });
      });

      // Internal jump buttons & copy buttons
      host.querySelectorAll('[data-jump]').forEach((el) => {
        el.addEventListener('click', () => this.goToSpreadById(el.dataset.jump));
      });
      host.querySelectorAll('.code-copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const code = btn.closest('.code-block')?.querySelector('pre')?.textContent || '';
          navigator.clipboard?.writeText(code).then(() => {
            const orig = btn.textContent;
            btn.textContent = 'コピー済';
            setTimeout(() => (btn.textContent = orig), 1400);
          });
        });
      });

      this.bindDiagramFrames(host);
      this.bindDiagramLightbox(host);

      this.updateChrome();
    },

    ensureLightbox() {
      let lb = document.getElementById('diagram-lightbox');
      if (lb) return lb;
      lb = document.createElement('div');
      lb.id = 'diagram-lightbox';
      lb.className = 'diagram-lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', '図解の拡大表示');
      lb.innerHTML = `
        <div class="diagram-lightbox-inner">
          <button type="button" class="diagram-lightbox-close" aria-label="閉じる">✕</button>
          <img class="diagram-lightbox-img" alt="">
          <div class="diagram-lightbox-caption"></div>
        </div>
      `;
      document.body.appendChild(lb);

      const close = () => lb.classList.remove('is-open');
      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.closest('.diagram-lightbox-close')) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lb.classList.contains('is-open')) {
          e.stopPropagation();
          close();
        }
      });
      return lb;
    },

    bindDiagramLightbox(host) {
      host.querySelectorAll('.diagram-img-wrap').forEach((btn) => {
        btn.addEventListener('click', () => {
          const img = btn.querySelector('.diagram-img');
          if (!img) return;
          const card = btn.closest('.diagram-card');
          const caption = card?.querySelector('.diagram-caption')?.textContent || img.alt || '';
          const lb = this.ensureLightbox();
          const lbImg = lb.querySelector('.diagram-lightbox-img');
          const lbCap = lb.querySelector('.diagram-lightbox-caption');
          lbImg.src = img.currentSrc || img.src;
          lbImg.alt = img.alt || '';
          lbCap.textContent = caption;
          lb.classList.add('is-open');
        });
      });
    },

    bindDiagramFrames(host) {
      host.querySelectorAll('.diagram-card--steps').forEach((card) => {
        const buttons = Array.from(card.querySelectorAll('.diagram-nav .diagram-step-btn'));
        const frames = Array.from(card.querySelectorAll('.dframe'));
        const applyFrame = (frame) => {
          card.dataset.frame = String(frame);
          frames.forEach((group) => {
            group.classList.toggle('is-current', group.dataset.frame === card.dataset.frame);
          });
          buttons.forEach((btn) => {
            btn.setAttribute('aria-pressed', btn.dataset.frame === card.dataset.frame ? 'true' : 'false');
          });
        };

        applyFrame(card.dataset.frame || buttons[0]?.dataset.frame || '1');

        buttons.forEach((btn) => {
          btn.addEventListener('click', () => applyFrame(btn.dataset.frame));
        });

        card.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          if (e.altKey || e.metaKey || e.ctrlKey) return;
          const el = e.target;
          if (!el || typeof el.closest !== 'function') return;
          if (el.closest('input, textarea') || el.isContentEditable) return;

          const index = buttons.findIndex((btn) => btn.dataset.frame === card.dataset.frame);
          if (index < 0) return;
          const next = e.key === 'ArrowRight' ? index + 1 : index - 1;
          e.preventDefault();
          e.stopPropagation();
          if (next < 0 || next >= buttons.length) return;
          applyFrame(buttons[next].dataset.frame);
          buttons[next].focus({ preventScroll: true });
        });
      });
    },

    /* ========================================================================
       EXAM TRAP FLASHCARDS (30 Tasks Interactive 3D Drill)
       ======================================================================== */
    renderFlashcardsSpreadHtml(spread, domainStyle) {
      const leftNum = spread.pages ? spread.pages[0] : 35;
      const rightNum = spread.pages ? spread.pages[1] : 36;
      return `
        <article class="spread" style="${domainStyle}">
          <section class="page page-left">
            <div class="page-body">
              <div class="chapter-kicker">EXAM TRAP FLASHCARDS</div>
              <h1 class="page-title">試験の罠（Anti-Pattern）一問一答ドリル</h1>
              <p class="page-lead">CCAF 全30タスクの「よくある誤設計（Exam Trap）」を表に、「正しいアーキテクチャ設計」を裏に収録しました。カードクリックまたは <code>Space</code> キーで裏返せます。</p>

              <div class="study-kpi-grid" id="fc-kpis"></div>

              <h3 class="section-heading">出題フィルタ</h3>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px" id="fc-filters">
                <button type="button" class="mm-chip is-active" data-fc-filter="all">すべて (${(window.MINDMAP_DATA?.domains || []).reduce((a, b) => a + b.tasks.length, 0)})</button>
                <button type="button" class="mm-chip" data-fc-filter="unmastered">未習得のみ</button>
                ${(window.MINDMAP_DATA?.domains || []).map((dom, idx) => `<button type="button" class="mm-chip" data-fc-filter="${dom.id}">D${idx + 1} (${dom.weight})</button>`).join('')}
              </div>

              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="topbar-btn" id="fc-shuffle">シャッフル</button>
                <button type="button" class="topbar-btn" id="fc-reset-mastery">習得マークをリセット</button>
              </div>
            </div>
            <div class="page-folio"><span>${leftNum}</span></div>
          </section>
          <section class="page page-right">
            <div class="page-body">
              <div style="text-align:right;font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);margin-bottom:6px" id="fc-counter">1 / 30</div>
              <div class="fc-stage" id="fc-stage"></div>
            </div>
            <div class="page-folio"><span>${rightNum}</span></div>
          </section>
        </article>`;
    },

    initFlashcardsDeck(host) {
      const allCards = [];
      (window.MINDMAP_DATA?.domains || []).forEach((dom) => {
        dom.tasks.forEach((t) => {
          allCards.push({
            id: t.id,
            domainId: dom.id,
            domainCode: dom.code,
            color: dom.color,
            title: t.title,
            trap: t.trap,
            detail: t.detail,
            keywords: t.keywords || [],
            spreadId: t.spreadId
          });
        });
      });

      const buildDeck = (shuffle = false) => {
        let deck = allCards.filter((c) => {
          if (this.fcFilter === 'all') return true;
          if (this.fcFilter === 'unmastered') return !this.fcMastered[c.id];
          return c.domainId === this.fcFilter;
        });
        if (shuffle) {
          deck = deck.slice().sort(() => Math.random() - 0.5);
        }
        this.fcDeck = deck;
        this.fcIndex = 0;
        this.fcFlipped = false;
        renderCard();
      };

      const renderCard = () => {
        const stage = host.querySelector('#fc-stage');
        const counter = host.querySelector('#fc-counter');
        const kpis = host.querySelector('#fc-kpis');
        const masteredCount = Object.keys(this.fcMastered).length;
        const pct = allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0;

        if (kpis) {
          kpis.innerHTML = `
            <div class="study-kpi"><div class="study-kpi-val">${masteredCount}/${allCards.length}</div><div class="study-kpi-label">習得済タスク</div></div>
            <div class="study-kpi"><div class="study-kpi-val">${pct}%</div><div class="study-kpi-label">習得率</div></div>
            <div class="study-kpi"><div class="study-kpi-val">${this.fcDeck.length}</div><div class="study-kpi-label">現在のデッキ</div></div>`;
        }

        if (!stage) return;
        if (this.fcDeck.length === 0) {
          if (counter) counter.textContent = '0 / 0';
          stage.innerHTML = `
            <div class="callout callout--info" style="margin-top:24px">
              <div class="callout-title">すべてのカードを習得しました！</div>
              素晴らしいです！フィルタを「すべて」に戻すか、巻末の24問本番模擬試験に挑戦しましょう。
            </div>`;
          return;
        }

        const card = this.fcDeck[this.fcIndex];
        const isMastered = Boolean(this.fcMastered[card.id]);
        if (counter) counter.textContent = `${this.fcIndex + 1} / ${this.fcDeck.length}`;

        stage.innerHTML = `
          <div class="fc-card-scene">
            <div class="fc-card ${this.fcFlipped ? 'is-flipped' : ''}" id="fc-card" style="--fc-color:${card.color}">
              <div class="fc-face fc-front">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="fc-label">${this.escapeHtml(card.domainCode)} / Task ${this.escapeHtml(card.id)}</span>
                    ${isMastered ? '<span class="study-pill-btn is-read">✓ 習得済</span>' : ''}
                  </div>
                  <div class="fc-prompt">${this.escapeHtml(card.title)}</div>
                  <div class="fc-trap-box">
                    <strong>よくある罠（Exam Trap）：</strong><br>${this.escapeHtml(card.trap)}
                  </div>
                </div>
                <div style="font-size:0.78rem;color:var(--ink-secondary);text-align:center">
                  どう設計すべきか考えてから、カードをクリック（または Space）で解答を見る →
                </div>
              </div>
              <div class="fc-face fc-back">
                <div>
                  <div class="fc-label" style="color:var(--ok-color)">正解のアーキテクチャ設計（Task ${this.escapeHtml(card.id)}）</div>
                  <div class="fc-answer-box" style="margin-top:10px">${this.escapeHtml(card.detail)}</div>
                  <div class="mm-task-keywords" style="margin-top:12px">
                    ${card.keywords.map((kw) => `<span class="mm-kw">${this.escapeHtml(kw)}</span>`).join('')}
                  </div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <button type="button" class="quiz-jump-link" id="fc-jump-lecture">関連講義ページを開く</button>
                  <span style="font-size:0.74rem;color:var(--ink-muted)">クリックで表へ戻る</span>
                </div>
              </div>
            </div>
          </div>
          <div class="fc-actions">
            <button type="button" class="topbar-btn" id="fc-prev">← 前</button>
            <button type="button" class="topbar-btn" id="fc-again">もう一度 ↻</button>
            <button type="button" class="topbar-btn topbar-btn--accent" id="fc-gotit">覚えた ✓</button>
            <button type="button" class="topbar-btn" id="fc-next">次 →</button>
          </div>
        `;

        stage.querySelector('#fc-card')?.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          this.fcFlipped = !this.fcFlipped;
          stage.querySelector('#fc-card')?.classList.toggle('is-flipped', this.fcFlipped);
        });

        stage.querySelector('#fc-jump-lecture')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.goToSpreadById(card.spreadId);
        });

        stage.querySelector('#fc-prev')?.addEventListener('click', () => {
          this.fcIndex = (this.fcIndex - 1 + this.fcDeck.length) % this.fcDeck.length;
          this.fcFlipped = false;
          renderCard();
        });

        stage.querySelector('#fc-next')?.addEventListener('click', () => {
          this.fcIndex = (this.fcIndex + 1) % this.fcDeck.length;
          this.fcFlipped = false;
          renderCard();
        });

        stage.querySelector('#fc-again')?.addEventListener('click', () => {
          delete this.fcMastered[card.id];
          this.saveState();
          this.fcIndex = (this.fcIndex + 1) % this.fcDeck.length;
          this.fcFlipped = false;
          renderCard();
        });

        stage.querySelector('#fc-gotit')?.addEventListener('click', () => {
          this.fcMastered[card.id] = true;
          this.saveState();
          if (this.fcFilter === 'unmastered') {
            buildDeck(false);
          } else {
            this.fcIndex = (this.fcIndex + 1) % this.fcDeck.length;
            this.fcFlipped = false;
            renderCard();
          }
        });
      };

      host.querySelectorAll('[data-fc-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          host.querySelectorAll('[data-fc-filter]').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          this.fcFilter = btn.dataset.fcFilter;
          buildDeck(false);
        });
      });

      host.querySelector('#fc-shuffle')?.addEventListener('click', () => buildDeck(true));
      host.querySelector('#fc-reset-mastery')?.addEventListener('click', () => {
        this.fcMastered = {};
        this.saveState();
        buildDeck(false);
      });

      buildDeck(false);
    },

    /* ========================================================================
       QUIZ & TIMED MOCK EXAM SIMULATOR
       ======================================================================== */
    renderQuizSpreadHtml(spread, domainStyle) {
      const quizzes = spread.quizzes || [];
      const mid = Math.ceil(quizzes.length / 2);
      const leftQuizzes = quizzes.slice(0, mid);
      const rightQuizzes = quizzes.slice(mid);
      const leftPageNum = spread.pages ? spread.pages[0] : this.currentIndex * 2 + 1;
      const rightPageNum = spread.pages ? spread.pages[1] : this.currentIndex * 2 + 2;

      const introHtml = `
        <div class="chapter-kicker">${this.escapeHtml(spread.chapterTag || 'シナリオ演習')}</div>
        <h1 class="page-title">${this.escapeHtml(spread.title)}</h1>
        <p class="page-lead">${this.escapeHtml(spread.lead || '')}</p>
        ${spread.type === 'mock' ? '<div id="mock-scoreboard-host"></div>' : ''}
      `;

      return `
        <article class="spread" style="${domainStyle}">
          <section class="page page-left">
            <div class="page-body">
              ${introHtml}
              ${leftQuizzes.map((q) => this.renderQuizCard(q, spread.type === 'mock')).join('')}
            </div>
            <div class="page-folio"><span>${leftPageNum}</span></div>
          </section>
          <section class="page page-right">
            <div class="page-body">
              ${rightQuizzes.map((q) => this.renderQuizCard(q, spread.type === 'mock')).join('')}
              ${spread.summaryNote ? `<div class="callout callout--info"><div class="callout-title">演習の振り返りポイント</div>${spread.summaryNote}</div>` : ''}
            </div>
            <div class="page-folio"><span>${rightPageNum}</span></div>
          </section>
        </article>`;
    },

    renderQuizCard(q, isMock) {
      const letters = ['A', 'B', 'C', 'D'];
      const isExamUnfinished = isMock && this.mockMode === 'exam' && !this.mockSubmitted;
      const saved = isMock && this.mockMode === 'exam' ? this.mockDraftAnswers[q.id] : this.answers[q.id];
      const answered = typeof saved === 'number';
      const showResult = !isExamUnfinished && answered;
      const isCorrect = showResult && saved === q.answer;
      const isFlagged = Boolean(this.mockFlags[q.id]);

      return `
        <div class="quiz-card ${isFlagged ? 'is-flagged' : ''}" data-quiz-id="${q.id}">
          <div class="quiz-header">
            <div class="quiz-header-left">
              <span class="quiz-num">${this.escapeHtml(q.label || q.id)}</span>
              <span class="quiz-scenario-tag">${this.escapeHtml(q.scenario || '')}</span>
            </div>
            <div class="quiz-header-actions">
              <button type="button" class="quiz-reset-btn ${showResult ? 'is-visible' : ''}" data-reset-quiz-id="${q.id}" title="この問題の選択をリセット">↺ やり直す</button>
              ${isMock ? `<button type="button" class="quiz-flag-btn ${isFlagged ? 'is-flagged' : ''}" data-flag-id="${q.id}">${isFlagged ? '⚑ 見直し中' : '⚐ 見直し'}</button>` : ''}
            </div>
          </div>
          <p class="quiz-stem">${this.escapeHtml(q.stem)}</p>
          <div class="quiz-options">
            ${q.options
              .map((opt, idx) => {
                let cls = 'quiz-option';
                if (isExamUnfinished) {
                  if (idx === saved) cls += ' is-selected';
                } else if (showResult) {
                  if (idx === q.answer) cls += ' is-correct';
                  else if (idx === saved && idx !== q.answer) cls += ' is-wrong';
                }
                return `
                  <button class="${cls}" type="button" data-opt-idx="${idx}" ${showResult ? 'disabled' : ''}>
                    <span class="quiz-option-key">${letters[idx]}</span>
                    <span>${this.escapeHtml(opt)}</span>
                  </button>`;
              })
              .join('')}
          </div>
          <div class="quiz-explanation ${showResult ? 'is-visible ' + (isCorrect ? 'is-pass' : 'is-fail') : ''}">
            <strong>${isCorrect ? '正解' : '不正解（正解: ' + letters[q.answer] + '）'}</strong> — ${q.explanation}
            ${q.refSpread ? `<br><button type="button" class="quiz-jump-link" data-jump="${q.refSpread}">関連講義ページを復習する</button>` : ''}
          </div>
        </div>`;
    },

    bindQuizInteractions(host, spread) {
      const quizzes = spread.quizzes || [];
      const quizMap = new Map(quizzes.map((q) => [q.id, q]));
      const isMock = spread.type === 'mock';

      host.querySelectorAll('[data-flag-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.flagId;
          if (this.mockFlags[id]) delete this.mockFlags[id];
          else this.mockFlags[id] = true;
          const card = btn.closest('.quiz-card');
          card?.classList.toggle('is-flagged', Boolean(this.mockFlags[id]));
          btn.classList.toggle('is-flagged', Boolean(this.mockFlags[id]));
          btn.textContent = this.mockFlags[id] ? '⚑ 見直し中' : '⚐ 見直し';
          if (isMock) this.updateMockScoreboard(spread);
        });
      });

      host.querySelectorAll('[data-reset-quiz-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.resetQuizId;
          delete this.answers[id];
          delete this.mockDraftAnswers[id];
          this.saveState();
          const card = btn.closest('.quiz-card');
          if (card) {
            card.querySelectorAll('.quiz-option').forEach((b) => {
              b.disabled = false;
              b.classList.remove('is-correct', 'is-wrong', 'is-selected');
            });
            const exp = card.querySelector('.quiz-explanation');
            if (exp) exp.classList.remove('is-visible', 'is-pass', 'is-fail');
            btn.classList.remove('is-visible');
          }
          this.renderStudyBar();
          if (isMock) this.updateMockScoreboard(spread);
        });
      });

      host.querySelectorAll('.quiz-card').forEach((card) => {
        const qId = card.dataset.quizId;
        const q = quizMap.get(qId);
        if (!q) return;

        card.querySelectorAll('.quiz-option').forEach((btn) => {
          btn.addEventListener('click', () => {
            const chosen = parseInt(btn.dataset.optIdx, 10);

            // Timed Exam Mode (before submission): record selection without revealing answer
            if (isMock && this.mockMode === 'exam' && !this.mockSubmitted) {
              this.mockDraftAnswers[qId] = chosen;
              card.querySelectorAll('.quiz-option').forEach((b, i) => {
                b.classList.toggle('is-selected', i === chosen);
              });
              this.updateMockScoreboard(spread);
              return;
            }

            // Practice Mode: immediate grading
            this.answers[qId] = chosen;
            this.saveState();

            const letters = ['A', 'B', 'C', 'D'];
            const isCorrect = chosen === q.answer;
            card.querySelectorAll('.quiz-option').forEach((b, i) => {
              b.disabled = true;
              if (i === q.answer) b.classList.add('is-correct');
              else if (i === chosen) b.classList.add('is-wrong');
            });

            const exp = card.querySelector('.quiz-explanation');
            if (exp) {
              exp.innerHTML = `
                <strong>${isCorrect ? '正解' : '不正解（正解: ' + letters[q.answer] + '）'}</strong> — ${q.explanation}
                ${q.refSpread ? `<br><button type="button" class="quiz-jump-link" data-jump="${q.refSpread}">関連講義ページを復習する</button>` : ''}`;
              exp.classList.add('is-visible', isCorrect ? 'is-pass' : 'is-fail');
              exp.querySelectorAll('[data-jump]').forEach((el) => {
                el.addEventListener('click', () => this.goToSpreadById(el.dataset.jump));
              });
            }

            card.querySelector('[data-reset-quiz-id]')?.classList.add('is-visible');
            this.renderStudyBar();
            if (isMock) this.updateMockScoreboard(spread);
          });
        });
      });

      if (isMock) this.updateMockScoreboard(spread);
    },

    formatClock(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    },

    toggleMockTimer(spread) {
      if (this.mockTimerRunning) {
        clearInterval(this.mockTimerHandle);
        this.mockTimerRunning = false;
      } else {
        this.mockTimerRunning = true;
        this.mockTimerHandle = setInterval(() => {
          if (this.mockRemainingSec > 0) {
            this.mockRemainingSec--;
            const el = document.getElementById('mock-timer-val');
            if (el) el.textContent = this.formatClock(this.mockRemainingSec);
          } else {
            clearInterval(this.mockTimerHandle);
            this.mockTimerRunning = false;
            this.submitMockExam(spread);
          }
        }, 1000);
      }
      this.updateMockScoreboard(spread);
    },

    submitMockExam(spread) {
      clearInterval(this.mockTimerHandle);
      this.mockTimerRunning = false;
      this.mockSubmitted = true;
      // Copy draft answers into persistent answers
      Object.assign(this.answers, this.mockDraftAnswers);
      this.saveState();
      this.renderCurrentSpread();
    },

    updateMockScoreboard(spread) {
      const el = document.getElementById('mock-scoreboard-host');
      if (!el) return;
      const quizzes = spread.quizzes || [];
      const isExam = this.mockMode === 'exam';
      const source = isExam ? this.mockDraftAnswers : this.answers;

      let answeredCount = 0;
      let correctCount = 0;
      const domBreakdown = { D1: [0, 0], D2: [0, 0], D3: [0, 0], D4: [0, 0], D5: [0, 0] };

      quizzes.forEach((q) => {
        const m = q.label && q.label.match(/\[(D[1-5])\]/);
        const dk = m ? m[1] : null;
        if (dk) domBreakdown[dk][1]++;
        if (typeof source[q.id] === 'number') {
          answeredCount++;
          if (source[q.id] === q.answer) {
            correctCount++;
            if (dk) domBreakdown[dk][0]++;
          }
        }
      });

      const flaggedCount = Object.keys(this.mockFlags).length;
      const scaled = quizzes.length > 0 ? Math.round((correctCount / quizzes.length) * 1000) : 0;
      const showScore = !isExam || this.mockSubmitted;
      const allDone = answeredCount === quizzes.length;
      const passed = scaled >= 720;

      const statusBadge = !showScore
        ? `<span class="mock-status-badge is-pending">本番回答中: ${answeredCount}/${quizzes.length}問（見直し⚑ ${flaggedCount}）</span>`
        : !allDone && !this.mockSubmitted
        ? `<span class="mock-status-badge is-pending">回答中: ${answeredCount} / ${quizzes.length}問</span>`
        : passed
        ? `<span class="mock-status-badge is-pass">合格ライン到達 (720点以上)</span>`
        : `<span class="mock-status-badge is-fail">要復習 (合格ライン 720/1000)</span>`;

      el.innerHTML = `
        <div class="mock-scoreboard">
          <div class="mock-mode-row">
            <div style="display:flex;gap:6px">
              <button type="button" class="mm-btn ${!isExam ? 'is-active' : ''}" id="btn-mock-practice">練習モード (即時解説)</button>
              <button type="button" class="mm-btn ${isExam ? 'is-active' : ''}" id="btn-mock-exam">本番シミュレーター (一括採点)</button>
            </div>
            ${
              isExam
                ? `<div style="display:flex;align-items:center;gap:6px">
                    <span class="mock-timer" id="mock-timer-val">${this.formatClock(this.mockRemainingSec)}</span>
                    ${!this.mockSubmitted ? `<button type="button" class="mm-btn" id="btn-mock-timer">${this.mockTimerRunning ? '一時停止' : '開始'}</button>` : ''}
                    ${!this.mockSubmitted ? `<button type="button" class="topbar-btn topbar-btn--accent" id="btn-mock-submit">採点して結果を見る</button>` : `<button type="button" class="mm-btn" id="btn-mock-retry">もう一度挑戦</button>`}
                  </div>`
                : ''
            }
          </div>
          <div class="mock-score-top">
            <div>
              <div style="font-size:0.74rem;color:var(--ink-secondary)">CCAF 換算スコア${showScore ? `（正答 ${correctCount}/${quizzes.length}）` : '（提出後に採点）'}</div>
              <div class="mock-scaled-score">${showScore && (answeredCount > 0 || this.mockSubmitted) ? scaled : '---'} <span style="font-size:0.86rem;font-weight:400;color:var(--ink-secondary)">/ 1,000</span></div>
            </div>
            <div>${statusBadge}</div>
          </div>
          ${
            showScore && (this.mockSubmitted || allDone)
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-hairline);font-size:0.74rem;font-family:var(--font-mono)">
                  ${Object.entries(domBreakdown)
                    .map(([k, [c, t]]) => `<span><strong>${k}:</strong> ${c}/${t}</span>`)
                    .join('')}
                </div>`
              : ''
          }
        </div>`;

      el.querySelector('#btn-mock-practice')?.addEventListener('click', () => {
        clearInterval(this.mockTimerHandle);
        this.mockTimerRunning = false;
        this.mockMode = 'practice';
        this.renderCurrentSpread();
      });

      el.querySelector('#btn-mock-exam')?.addEventListener('click', () => {
        this.mockMode = 'exam';
        this.renderCurrentSpread();
      });

      el.querySelector('#btn-mock-timer')?.addEventListener('click', () => this.toggleMockTimer(spread));
      el.querySelector('#btn-mock-submit')?.addEventListener('click', () => this.submitMockExam(spread));
      el.querySelector('#btn-mock-retry')?.addEventListener('click', () => {
        this.mockDraftAnswers = {};
        this.mockFlags = {};
        this.mockSubmitted = false;
        this.mockRemainingSec = 48 * 60;
        this.renderCurrentSpread();
      });
    },

    /* ========================================================================
       Study Log & Sticky Notes Drawer
       ======================================================================== */
    renderStudyDrawer() {
      const body = document.getElementById('study-drawer-body');
      if (!body) return;

      const totalSpreads = this.data.spreads.length;
      const readEntries = this.data.spreads
        .map((sp) => ({ spread: sp, dates: this.getReadDates(sp.id) }))
        .filter((e) => e.dates.length > 0)
        .sort((a, b) => b.dates[b.dates.length - 1].localeCompare(a.dates[a.dates.length - 1]));
      const readCount = readEntries.length;
      const totalReadStamps = readEntries.reduce((acc, e) => acc + e.dates.length, 0);
      const totalHighlights = Object.values(this.highlights).reduce((a, b) => a + b.length, 0);

      let answeredQ = 0;
      let correctQ = 0;
      const wrongQuestions = [];

      const domainStats = (window.MINDMAP_DATA?.domains || []).map((dom, idx) => ({
        key: dom.id,
        label: `Domain ${idx + 1} (${dom.weight})`,
        color: dom.color || `var(--d${idx + 1}-color)`,
        total: 0,
        correct: 0
      }));

      this.data.spreads.forEach((sp) => {
        (sp.quizzes || []).forEach((q) => {
          const ans = this.answers[q.id];
          const domMatch = q.id.match(/^(d[1-9])-/) || (q.label && q.label.match(/\[D([1-9])\]/));
          const domKey = domMatch ? (domMatch[1].startsWith('d') ? domMatch[1] : `d${domMatch[1]}`) : null;
          const ds = domainStats.find((d) => d.key === domKey);
          if (ds) ds.total++;

          if (typeof ans === 'number') {
            answeredQ++;
            if (ans === q.answer) {
              correctQ++;
              if (ds) ds.correct++;
            } else {
              wrongQuestions.push({ spreadId: sp.id, q });
            }
          }
        });
      });

      const totalMinutes = Object.values(this.studyLog).reduce((a, b) => a + b, 0);
      const accuracyPct = answeredQ > 0 ? Math.round((correctQ / answeredQ) * 100) : 0;

      const stickyEntries = Object.entries(this.stickyNotes)
        .map(([id, data]) => {
          const sp = this.data.spreads.find((s) => s.id === id);
          return sp ? { spread: sp, ...data } : null;
        })
        .filter(Boolean)
        .filter((item) => this.stickyFilter === 'all' || item.color === this.stickyFilter);

      const logDays = Object.entries(this.studyLog).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7);

      body.innerHTML = `
        <div class="study-kpi-grid">
          <div class="study-kpi">
            <div class="study-kpi-val">${readCount}/${totalSpreads}</div>
            <div class="study-kpi-label">読了見開き（延べ ${totalReadStamps}回）</div>
          </div>
          <div class="study-kpi">
            <div class="study-kpi-val">${answeredQ > 0 ? accuracyPct + '%' : '—'}</div>
            <div class="study-kpi-label">正答率 (${correctQ}/${answeredQ})</div>
          </div>
          <div class="study-kpi">
            <div class="study-kpi-val">${totalMinutes}分</div>
            <div class="study-kpi-label">学習時間 / マーカー${totalHighlights}</div>
          </div>
        </div>

        <div class="study-section-title">
          <span>付箋・学習メモ一覧 (${Object.keys(this.stickyNotes).length})</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
          ${[
            ['all', 'すべて'],
            ['review', '要復習'],
            ['important', '重要'],
            ['mastered', '理解済']
          ]
            .map(
              ([k, lbl]) =>
                `<button type="button" class="mm-chip ${this.stickyFilter === k ? 'is-active' : ''}" data-sticky-filter="${k}">${lbl}</button>`
            )
            .join('')}
        </div>
        ${
          stickyEntries.length === 0
            ? `<p style="font-size:0.78rem;color:var(--ink-muted);margin:6px 0 12px">まだ付箋がありません。各見開き上部の「＋ 付箋・メモを貼る」から追加できます。</p>`
            : stickyEntries
                .map((item) => {
                  const meta = STICKY_META[item.color] || STICKY_META.review;
                  const cls =
                    item.color === 'important'
                      ? ' sticky-list-item--important'
                      : item.color === 'mastered'
                      ? ' sticky-list-item--mastered'
                      : '';
                  return `
                    <button type="button" class="sticky-list-item${cls}" data-drawer-jump="${item.spread.id}">
                      <div class="sticky-item-head">
                        <span>${this.escapeHtml(item.spread.title)}</span>
                        <span style="color:${meta.color}">${meta.label}</span>
                      </div>
                      ${item.note ? `<div class="sticky-item-note">${this.escapeHtml(item.note)}</div>` : ''}
                    </button>`;
                })
                .join('')
        }

        <div class="study-section-title"><span>ドメイン別 正答状況</span></div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
          ${domainStats
            .map((ds) => {
              const pct = ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0;
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.76rem;margin-bottom:3px">
                    <span>${ds.label}</span>
                    <span style="font-family:var(--font-mono)">${ds.correct}/${ds.total} (${pct}%)</span>
                  </div>
                  <div class="domain-bar-track"><div class="domain-bar-fill" style="width:${pct}%;background:${ds.color}"></div></div>
                </div>`;
            })
            .join('')}
        </div>

        ${
          wrongQuestions.length > 0
            ? `
          <div class="study-section-title"><span>間違えた問題（弱点復習: ${wrongQuestions.length}問）</span></div>
          ${wrongQuestions
            .slice(0, 6)
            .map(
              (w) => `
            <button type="button" class="sticky-list-item" data-drawer-jump="${w.spreadId}">
              <div class="sticky-item-head"><span>${this.escapeHtml(w.q.label)}</span><span style="color:var(--err-color)">要見直し</span></div>
              <div class="sticky-item-note">${this.escapeHtml(w.q.stem.slice(0, 56))}…</div>
            </button>`
            )
            .join('')}`
            : ''
        }

        <div class="study-section-title"><span>ページ別 読了履歴 (${readEntries.length}見開き / 延べ${totalReadStamps}回)</span></div>
        ${
          readEntries.length === 0
            ? `<p style="font-size:0.76rem;color:var(--ink-muted);margin:4px 0 12px">各ページ上部の「＋ 今日読んだ」を押すと、周回ごとの読了日が記録されます。</p>`
            : readEntries
                .map(
                  (e) => `
                <button type="button" class="sticky-list-item sticky-list-item--mastered" data-drawer-jump="${e.spread.id}">
                  <div class="sticky-item-head">
                    <span>${this.escapeHtml(e.spread.title)}</span>
                    <span style="color:var(--ok-color);font-family:var(--font-mono)">${e.dates.length}回</span>
                  </div>
                  <div class="sticky-item-note" style="font-family:var(--font-mono);font-size:0.72rem">${e.dates.map((d) => this.formatShortDate(d)).join(' → ')}</div>
                </button>`
                )
                .join('')
        }

        <div class="study-section-title"><span>日別学習ログ</span></div>
        ${
          logDays.length === 0
            ? `<p style="font-size:0.76rem;color:var(--ink-muted)">閲覧1分ごとに自動で記録されます。</p>`
            : logDays
                .map(([day, mins]) => `<div class="study-log-row"><span>${day}</span><strong>${mins} 分</strong></div>`)
                .join('')
        }

        <div class="study-section-title"><span>学習データのバックアップ</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <button type="button" class="topbar-btn" id="btn-export-study">JSON 書き出し</button>
          <label class="topbar-btn" style="cursor:pointer">
            JSON 読み込み
            <input type="file" id="input-import-study" accept="application/json" style="display:none">
          </label>
        </div>
      `;

      body.querySelectorAll('[data-sticky-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.stickyFilter = btn.dataset.stickyFilter;
          this.renderStudyDrawer();
        });
      });

      body.querySelectorAll('[data-drawer-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.goToSpreadById(btn.dataset.drawerJump);
          this.toggleStudyDrawer(false);
        });
      });

      body.querySelector('#btn-export-study')?.addEventListener('click', () => {
        const blob = new Blob(
          [
            JSON.stringify(
              {
                bookId: this.data.id,
                exportedAt: new Date().toISOString(),
                answers: this.answers,
                readSpreads: this.readSpreads,
                stickyNotes: this.stickyNotes,
                highlights: this.highlights,
                fcMastered: this.fcMastered,
                studyLog: this.studyLog
              },
              null,
              2
            )
          ],
          { type: 'application/json' }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.data.id}-study-log-${this.todayKey()}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });

      body.querySelector('#input-import-study')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (parsed.answers) this.answers = parsed.answers;
            if (parsed.readSpreads) this.readSpreads = parsed.readSpreads;
            if (parsed.stickyNotes) this.stickyNotes = parsed.stickyNotes;
            if (parsed.highlights) this.highlights = parsed.highlights;
            if (parsed.fcMastered) this.fcMastered = parsed.fcMastered;
            if (parsed.studyLog) this.studyLog = parsed.studyLog;
            this.saveState();
            this.renderToc();
            this.renderCurrentSpread();
            this.renderStudyDrawer();
            window.alert('学習データを読み込みました。');
          } catch (err) {
            window.alert('JSON ファイルの読み込みに失敗しました。');
          }
        };
        reader.readAsText(file);
      });
    },

    updateChrome() {
      const total = this.data.spreads.length;
      const progress = document.getElementById('topbar-progress');
      if (progress) progress.textContent = `${this.currentIndex + 1} / ${total}`;

      const prevEdge = document.getElementById('btn-edge-prev');
      const nextEdge = document.getElementById('btn-edge-next');
      if (prevEdge) prevEdge.disabled = this.currentIndex === 0;
      if (nextEdge) nextEdge.disabled = this.currentIndex === total - 1;

      const mPrev = document.getElementById('btn-mobile-prev');
      const mNext = document.getElementById('btn-mobile-next');
      const mProg = document.getElementById('mobile-nav-progress');
      if (mPrev) mPrev.disabled = this.currentIndex === 0;
      if (mNext) mNext.disabled = this.currentIndex === total - 1;
      if (mProg) mProg.textContent = `${this.currentIndex + 1} / ${total}`;

      const cur = this.data.spreads[this.currentIndex];
      document.getElementById('btn-mindmap')?.classList.toggle('is-active', cur?.type === 'mindmap');
      document.getElementById('btn-flashcards')?.classList.toggle('is-active', cur?.type === 'flashcards');

      document.querySelectorAll('.toc-item').forEach((item) => {
        item.classList.toggle('is-current', parseInt(item.dataset.spreadIdx, 10) === this.currentIndex);
      });

      document.querySelectorAll('.nav-dot').forEach((dot) => {
        dot.classList.toggle('is-current', parseInt(dot.dataset.spreadIdx, 10) === this.currentIndex);
      });
    },

    initMobileUX() {
      // Shorten desktop keyboard-hint labels on narrow mobile viewports
      const syncMobileLabels = () => {
        const isMobile = window.matchMedia('(max-width: 760px)').matches;
        const labelMap = [
          ['btn-toc', '目次 (T)', '目次'],
          ['btn-mindmap', '全体マップ (M)', 'マップ'],
          ['btn-redsheet', '赤シート (R)', '赤シート'],
          ['btn-study-log', '学習記録 (L)', '記録'],
          ['btn-appearance', 'Aa 表示', 'Aa']
        ];
        labelMap.forEach(([id, desk, mob]) => {
          const el = document.getElementById(id);
          if (el) el.textContent = isMobile ? mob : desk;
        });
      };
      syncMobileLabels();
      window.addEventListener('resize', syncMobileLabels, { passive: true });

      // Bottom thumb-friendly navigation bar (shown on mobile viewports via CSS)
      if (!document.getElementById('mobile-bottom-nav')) {
        const nav = document.createElement('nav');
        nav.id = 'mobile-bottom-nav';
        nav.className = 'mobile-bottom-nav';
        nav.setAttribute('aria-label', 'ページ移動');
        nav.innerHTML = `
          <button type="button" class="mobile-nav-btn" id="btn-mobile-prev" aria-label="前の見開きへ">‹ 前へ</button>
          <button type="button" class="mobile-nav-center" id="btn-mobile-toc" aria-label="目次を開く">
            <span id="mobile-nav-progress">1 / 1</span>
            <span class="mobile-nav-caret">目次 ▾</span>
          </button>
          <button type="button" class="mobile-nav-btn" id="btn-mobile-next" aria-label="次の見開きへ">次へ ›</button>
        `;
        document.body.appendChild(nav);

        nav.querySelector('#btn-mobile-prev')?.addEventListener('click', () => {
          this.goToSpread(this.currentIndex - 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        nav.querySelector('#btn-mobile-next')?.addEventListener('click', () => {
          this.goToSpread(this.currentIndex + 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        nav.querySelector('#btn-mobile-toc')?.addEventListener('click', () => {
          this.toggleToc(true);
        });
      }

      // Horizontal swipe to turn pages on touch devices (avoiding conflicts with mindmap/code/tables)
      const stage = document.querySelector('.book-stage');
      if (!stage) return;
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let ignoreSwipe = false;

      stage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) { ignoreSwipe = true; return; }
        const cur = this.data?.spreads?.[this.currentIndex];
        const target = e.target;
        const inScrollable = target && typeof target.closest === 'function' &&
          target.closest('pre, code, table, .code-block, .mindmap-canvas, .fc-card, .diagram-lightbox, input, textarea');
        ignoreSwipe = Boolean(
          cur?.type === 'mindmap' ||
          document.body.classList.contains('is-mindmap-view') ||
          document.querySelector('.diagram-lightbox.is-open') ||
          inScrollable
        );
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
      }, { passive: true });

      stage.addEventListener('touchend', (e) => {
        if (ignoreSwipe || !e.changedTouches.length) return;
        const sel = window.getSelection ? String(window.getSelection()).trim() : '';
        if (sel.length > 0) return;

        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        const dt = Date.now() - startTime;
        if (dt > 650) return;
        if (Math.abs(dx) >= 68 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          if (dx < 0 && this.currentIndex < this.data.spreads.length - 1) {
            this.goToSpread(this.currentIndex + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (dx > 0 && this.currentIndex > 0) {
            this.goToSpread(this.currentIndex - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }, { passive: true });
    },

    escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },

    stripHtml(html) {
      const div = document.createElement('div');
      div.innerHTML = html;
      return div.textContent || div.innerText || '';
    }
  };

  window.BookEngine = BookEngine;
})();
