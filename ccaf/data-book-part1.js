/* ==========================================================================
   CCAF Book Content — Part 1 (Cover, Mindmap Entry, Domain 1 & Domain 2)
   ========================================================================== */

window.BOOK_DATA = {
  id: 'ccaf-foundations',
  shortTitle: 'CCAF 完全攻略本',
  title: 'Claude Certified Architect – Foundations 完全対策テキスト＆問題集',
  spreads: [
    /* ----------------------------------------------------------------------
       Spread 0: Cover & Exam Blueprint
       ---------------------------------------------------------------------- */
    {
      id: 'cover',
      group: 'はじめに',
      title: '表紙・CCAF 試験概要',
      pages: ['i', 'ii'],
      runningLeft: 'Anthropic Certification Reference',
      runningRight: 'Exam Blueprint & Study Guide',
      chapterTag: 'CCAR-F',
      left: `
        <div class="cover-page">
          <div>
            <span class="cover-badge">ANTHROPIC CERTIFICATION / EXAM CCAR-F</span>
            <h1 class="cover-title">Claude Certified Architect<br>— Foundations</h1>
            <p class="cover-subtitle">講義・アーキテクチャ図解・セマンティックマインドマップ・実戦シナリオ問題集を1冊に凝縮した公式試験完全攻略本</p>
            <div class="cover-accent-rule"></div>
            <p>本試験（CCAF）は、Claude API・Claude Agent SDK・Claude Code・Model Context Protocol（MCP）を用いた本番 AI システムの<strong>アーキテクチャ設計判断</strong>と<strong>トレードオフの見極め</strong>を問う実践型認定試験です。</p>
            <p>単なる API パラメータの暗記ではなく、「なぜその構成を選ぶのか」「どこに失敗リスク（Anti-Pattern）が潜むのか」を、左右見開きの講義と33問のシナリオ演習で体系的に習得します。</p>
          </div>
          <div>
            <div class="exam-spec-grid">
              <div class="spec-card">
                <div class="spec-val">60問 / 120分</div>
                <div class="spec-label">シナリオベース選択式（Pearson VUE）</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">720 / 1,000</div>
                <div class="spec-label">合格スコア基準（スケールスコア）</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">5 Domains</div>
                <div class="spec-label">全30個の公式 Task Statements</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">6 Scenarios</div>
                <div class="spec-label">本番想定シナリオから4つを出題</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
              <button type="button" class="topbar-btn topbar-btn--accent" data-jump="mindmap">全体マインドマップを開く（M）</button>
              <button type="button" class="topbar-btn" data-jump="d1-loops">Domain 1 講義をはじめる →</button>
              <button type="button" class="topbar-btn" data-jump="mock-exam">巻末模擬試験へ</button>
            </div>
          </div>
        </div>
      `,
      right: `
        <div class="chapter-kicker">出題構成と配点ウェイト</div>
        <h2 class="page-title">5つの試験ドメインと攻略マップ</h2>
        <p class="page-lead">配点が最も高い <strong>Domain 1（27%）</strong> と、実装色が強い <strong>Domain 3・4（各20%）</strong> で全体の約7割を占めます。各バーをクリックすると該当講義へ移動できます。</p>

        <div class="domain-bar-list">
          <div class="domain-bar-row" data-jump="d1-loops">
            <div class="domain-bar-meta"><span>Domain 1: Agentic Architecture &amp; Orchestration</span><span style="color:var(--d1-color)">27%</span></div>
            <div class="domain-bar-track"><div class="domain-bar-fill" style="width:100%;background:var(--d1-color)"></div></div>
          </div>
          <div class="domain-bar-row" data-jump="d2-tools">
            <div class="domain-bar-meta"><span>Domain 2: Tool Design &amp; MCP Integration</span><span style="color:var(--d2-color)">18%</span></div>
            <div class="domain-bar-track"><div class="domain-bar-fill" style="width:67%;background:var(--d2-color)"></div></div>
          </div>
          <div class="domain-bar-row" data-jump="d3-config">
            <div class="domain-bar-meta"><span>Domain 3: Claude Code Configuration &amp; Workflows</span><span style="color:var(--d3-color)">20%</span></div>
            <div class="domain-bar-track"><div class="domain-bar-fill" style="width:74%;background:var(--d3-color)"></div></div>
          </div>
          <div class="domain-bar-row" data-jump="d4-prompts">
            <div class="domain-bar-meta"><span>Domain 4: Prompt Engineering &amp; Structured Output</span><span style="color:var(--d4-color)">20%</span></div>
            <div class="domain-bar-track"><div class="domain-bar-fill" style="width:74%;background:var(--d4-color)"></div></div>
          </div>
          <div class="domain-bar-row" data-jump="d5-context">
            <div class="domain-bar-meta"><span>Domain 5: Context Management &amp; Reliability</span><span style="color:var(--d5-color)">15%</span></div>
            <div class="domain-bar-track"><div class="domain-bar-fill" style="width:56%;background:var(--d5-color)"></div></div>
          </div>
        </div>

        <h3 class="section-heading">本書の使い方とショートカット</h3>
        <table class="ref-table">
          <thead>
            <tr><th>操作 / 機能</th><th>説明</th></tr>
          </thead>
          <tbody>
            <tr><td><code>←</code> / <code>→</code> キー</td><td>前後の見開きページをめくります</td></tr>
            <tr><td><code>M</code> キー</td><td>全概念マインドマップ（拡大縮小で俯瞰⇔詳細切替）へ移動</td></tr>
            <tr><td><code>T</code> キー / <code>/</code> キー</td><td>目次ドロワー開閉 ／ 本書全文キーワード検索</td></tr>
            <tr><td>回答の自動保存</td><td>章末演習・巻末模擬試験の回答はブラウザに自動保存されます</td></tr>
          </tbody>
        </table>

        <div class="callout">
          <div class="callout-title">合格への最短ルート</div>
          まず次のページにある<strong>1ページ・マインドマップ</strong>を縮小（俯瞰）して全体像を掴み、各ドメインの講義見開き→章末問題→巻末模擬試験の順に進めてください。
        </div>
      `
    },

    /* ----------------------------------------------------------------------
       Spread 1: Full-Page Vertical Interactive Mindmap
       ---------------------------------------------------------------------- */
    {
      id: 'mindmap',
      type: 'mindmap',
      group: '全体俯瞰マップ',
      title: '全概念マインドマップ（拡大縮小・詳細切替）',
      domainColor: '#D97757',
      domainSoft: '#F6E6DF'
    },

    /* ----------------------------------------------------------------------
       PART 1: DOMAIN 1 (27%) — Agentic Architecture & Orchestration
       ---------------------------------------------------------------------- */
    {
      id: 'd1-loops',
      group: 'Domain 1: Agentic Architecture (27%)',
      title: '1.1〜1.2 Agentic Loop とマルチエージェント構造',
      pages: [1, 2],
      chapterTag: 'Domain 1 / 27%',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      left: `
        <div class="chapter-kicker">Domain 1 — Agentic Architecture &amp; Orchestration (27%)</div>
        <h1 class="page-title">自律エージェントループと協調アーキテクチャ</h1>
        <p class="page-lead">試験最大の配点（27%）を占める最重要領域です。モデル任せの曖昧な制御を避け、<code>stop_reason</code> や Hub-and-Spoke 構造によって予測可能で安全な実行ループを設計する力が問われます。</p>

        <h2 class="section-heading"><span class="task-badge">Task 1.1</span> Agentic Loop と stop_reason による制御</h2>
        <p>エージェントループは「モデル推論 → ツール要求検知 → ツール実行 → 結果を <code>tool_result</code> として再投入」を繰り返す制御構造です。</p>

        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.1 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-1-agentic-loop.webp" alt="Agentic Loop — stop_reason による制御（tool_use・end_turn・max_tokens の3分岐）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.1: ループの継続と停止は stop_reason で決まり、応答テキストの正規表現では決まらない。</div>
        </div>

        <h2 class="section-heading"><span class="task-badge">Task 1.2</span> Hub-and-Spoke マルチエージェント構造</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.2 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-2-hub-spoke.webp" alt="Hub-and-Spoke（採用）と交差メッシュ（罠）のマルチエージェント構造比較" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.2: スポークは Coordinator とだけ話し、交差するメッシュは状態追跡と障害切り分けが難しいため棄却する。</div>
        </div>
        <p>調査や複合業務など責務が肥大化する場合、<strong>Coordinator（ハブ）</strong>がタスクを意味論的に分解し、専門の <strong>Subagent（スポーク）</strong>へ並列委譲する Hub-and-Spoke 型を採用します。</p>
        <ul>
          <li><strong>Coordinator の責務</strong>：タスク計画、意味論的分解、サブエージェント起動、結果の検証と統合。</li>
          <li><strong>Subagent の責務</strong>：狭い専門領域（例：Web調査、DB照会、コード検証）に特化した自律実行。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading">実践コード: stop_reason ベースの標準ループ</h2>
        <div class="code-block">
          <div class="code-header"><span>python — agentic_loop.py</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>MAX_STEPS = 12  # 安全弁（終了判定の主軸ではない）

for step in range(MAX_STEPS):
    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=4096,
        tools=TOOLS,
        messages=messages,
    )
    messages.append({"role": "assistant", "content": response.content})

    if response.stop_reason == "end_turn":
        return extract_text(response.content)

    if response.stop_reason == "tool_use":
        tool_results = []
        for block in response.content:
            if block.type == "tool_use":
                out = dispatch_tool(block.name, block.input)
                tool_results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": out.payload,
                    "is_error": out.is_error,
                })
        messages.append({"role": "user", "content": tool_results})
        continue

    raise RuntimeError(f"Unexpected stop_reason: {response.stop_reason}")</code></pre>
        </div>

        <h2 class="section-heading">設計判断: Do / Don't 対比</h2>
        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（推奨設計）</span>
            <code>stop_reason</code> でループ制御し、最大ステップ数はあくまで無限ループ防止の安全弁として併用する。Coordinator が意味論的サブタスクに分解して並列委譲する。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（試験の罠）</span>
            応答テキストに「DONE」が含まれるか正規表現で判定する。単純な文字数・キーワード分割だけでサブエージェントに丸投げする。
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: 単一エージェント vs マルチエージェント</div>
          「何でもマルチエージェントにすれば良い」わけではありません。ツール数が少なく単純なワークフローでは単一エージェントの方が低レイテンシ・低コストです。<strong>コンテキスト分離・専門ツールの隔離・並列調査</strong>が必要なときに初めて Hub-and-Spoke を選択します。
        </div>
      `
    },

    {
      id: 'd1-subagents',
      group: 'Domain 1: Agentic Architecture (27%)',
      title: '1.3〜1.4 Subagent コンテキスト分離と構造化ハンドオフ',
      pages: [3, 4],
      chapterTag: 'Domain 1 / 27%',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      left: `
        <div class="chapter-kicker">Domain 1 — Subagent &amp; Handoff Design</div>
        <h1 class="page-title">コンテキスト分離と決定論的ハンドオフ</h1>
        <p class="page-lead">マルチエージェント構成で最も頻出する出題テーマが<strong>「サブエージェントは親のコンテキストを自動継承しない」</strong>という原則と、構造化データによるハンドオフ設計です。</p>

        <h2 class="section-heading"><span class="task-badge">Task 1.3</span> Agent SDK の Task ツールとコンテキスト境界</h2>
        <p>Claude Agent SDK で <code>Task</code> ツールを用いてサブエージェントを起動する際、サブエージェントは<strong>クリーンな独立コンテキスト</strong>で開始されます。</p>
        <ul>
          <li><strong>なぜ分離するのか？</strong> 親の長い会話履歴や無関係な試行錯誤を引き継ぐと、トークンコストが爆発し、無関係な情報による推論劣化（コンテキスト汚染）が起きるためです。</li>
          <li><strong>明示的コンテキスト渡し（Explicit Context Passing）</strong>：Coordinator は「目的・確定済み事実・制約条件・期待する出力フォーマット」だけを厳選してサブエージェントのプロンプト引数に渡します。</li>
          <li><strong>ツール権限の最小化</strong>：<code>allowedTools</code> 等でサブエージェントごとに必要なツールだけを許可します（例：調査サブエージェントには Read/Search のみ）。</li>
        </ul>

        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.3 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-3-context-isolation.webp" alt="サブエージェントのコンテキスト分離 — 親の履歴は自動継承されず最小タスク指示のみ渡す" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.3: サブエージェントは親の履歴を継承せず、明示的に渡された最小情報のみで並列稼働する。</div>
        </div>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 1.4</span> 決定論的ワークフローと構造化ハンドオフ</h2>
        <div class="ed-diagram" role="img" aria-label="自由記述は項目が欠け、構造化JSONは必須スキーマを保証する">
          <div class="ed-title"><span>構造化ハンドオフ（Structured Handoff）比較</span><span class="ed-subtitle">Free-text vs. Schema JSON</span></div>
          <div class="ed-grid-2">
            <div class="ed-card ed-card--bad">
              <span class="ed-badge ed-badge--bad">✕ 自由記述（罠）</span>
              <div class="ed-code">「お客様が怒っています。
たぶん返金が必要です。」</div>
              <div class="ed-note"><strong>欠落：</strong><code>order_id</code> / 検証済み事実 / 次アクションが抜け落ち、後続が再調査に陥る。</div>
            </div>
            <div class="ed-card ed-card--good">
              <span class="ed-badge ed-badge--good">✓ 構造化 JSON（採用）</span>
              <div class="ed-code">{
  <span class="k">"task_id"</span>: <span class="v">"T-18"</span>,
  <span class="k">"status"</span>: <span class="v">"partial"</span>,
  <span class="k">"facts"</span>: [<span class="v">"ORD-4821 確認済"</span>],
  <span class="k">"next_action"</span>: <span class="v">"escalate"</span>
}</div>
              <div class="ed-note">必須キーをスキーマ検証でき、人間にも後続エージェントにも迷わず引き継げる。</div>
            </div>
          </div>
          <div class="diagram-caption">図1.4: 自由記述は必須項目が欠けやすく、JSON スキーマで task_id・status・facts・next_action を保証する。</div>
        </div>
        <p>エージェント間や人間オペレーターへの引き継ぎ（Handoff）を自然言語の自由記述に任せると、必須項目の欠落や解釈ブレが発生します。JSON スキーマ等で<strong>構造化ハンドオフ</strong>を強制します。</p>

        <div class="code-block">
          <div class="code-header"><span>json — structured_handoff_payload.json</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>{
  "task_id": "research-pricing-2026",
  "status": "partial_success",
  "findings": [
    {
      "claim": "Message Batches API offers 50% cost reduction",
      "source_url": "https://docs.anthropic.com/...",
      "retrieved_at": "2026-12-10T09:00:00Z"
    }
  ],
  "gaps": ["Enterprise SLA details unavailable (403)"],
  "recommended_next_action": "fallback_to_internal_kb"
}</code></pre>
        </div>

        <h2 class="section-heading">いつ LLM 判断を使い、いつコードで強制するか</h2>
        <table class="ref-table">
          <thead>
            <tr><th>領域</th><th>決定論的コード（推奨）</th><th>LLM の推論（推奨）</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>業務ルール</strong></td><td>返金上限額チェック、権限確認、状態遷移</td><td>顧客意図の分類、問い合わせ要約</td></tr>
            <tr><td><strong>ルーティング</strong></td><td>スキーマ検証後の次工程ディスパッチ</td><td>曖昧な課題のサブタスク意味論的分解</td></tr>
            <tr><td><strong>監査・安全</strong></td><td>PII マスキング、危険コマンドの遮断</td><td>リスク候補の自然言語説明の生成</td></tr>
          </tbody>
        </table>

        <div class="callout">
          <div class="callout-title">Exam Trap: 構造化ハンドオフの狙い</div>
          カスタマーサポートのエスカレーション問題では、「顧客との長いチャット履歴をそのまま人間に丸投げする」のではなく、<strong>顧客ID・注文番号・検証済み事実・試行済みアクション・エスカレーション理由</strong>を構造化サマリーとして渡す選択肢が正解になります。
        </div>
      `
    },

    {
      id: 'd1-hooks',
      group: 'Domain 1: Agentic Architecture (27%)',
      title: '1.5〜1.7 Hooks 制御・タスク分解・Session 管理',
      pages: [5, 6],
      chapterTag: 'Domain 1 / 27%',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      left: `
        <div class="chapter-kicker">Domain 1 — Hooks, Decomposition &amp; Sessions</div>
        <h1 class="page-title">Hooks による決定論的ガードレールとセッション戦略</h1>
        <p class="page-lead">プロンプトによる指示は「確率的」であり、必ず例外が起きます。本番システムで絶対に破られてはならないポリシーは <strong>Agent SDK Hooks</strong> でコードレベルに強制します。</p>

        <h2 class="section-heading"><span class="task-badge">Task 1.5</span> Agent SDK Hooks（PreToolUse / PostToolUse）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.5 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-5-hooks-pipeline.webp" alt="Hooks による決定論的制御 — PreToolUse と PostToolUse の実行パイプライン" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.5: PreToolUse は実行前にツールを止められ、許可されたときだけ実行し、PostToolUse が結果を検査する。</div>
        </div>
        <ul>
          <li><strong><code>PreToolUse</code> フック</strong>：ツールが実際に実行される<strong>直前</strong>に発火。引数を検査し、ポリシー違反（例：500ドル以上の自動返金、本番 DB への DROP、許可外ディレクトリへの書き込み）を決定論的にブロックまたは人間承認へリダイレクトします。</li>
          <li><strong><code>PostToolUse</code> フック</strong>：ツール実行<strong>直後</strong>に発火。戻り値の PII マスキング、監査ログ出力、巨大出力のトリミング、構造化フォーマット正規化を行います。</li>
        </ul>

        <h2 class="section-heading"><span class="task-badge">Task 1.6</span> 複雑タスクの分解（Fan-out / Fan-in）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.6 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-6-fanout-fanin.webp" alt="並列サブエージェント実行 — Fan-Out と Fan-In による分解・並列実行・統合" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.6: 1つのタスクを独立したサブタスクに分け、同時に走らせ、結果を検証・統合する。</div>
        </div>
        <p>マルチステップ業務は「依存関係の有無」で設計を分けます。</p>
        <ul>
          <li><strong>並列化（Fan-out / Fan-in）</strong>：複数データソースの調査、独立したファイルの静的解析などは並列サブエージェントで同時実行し、レイテンシを短縮します。</li>
          <li><strong>直列パイプライン</strong>：抽出 → 業務ロジック検証 → 承認 → 外部更新のように前段の出力が次段の前提になる場合は、明示的なステート遷移で直列実行します。</li>
        </ul>

        <h2 class="section-heading"><span class="task-badge">Task 1.7</span> Session Resume と Forking</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.7 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d1-7-resume-fork.webp" alt="セッション管理 — Resume（再開）と Fork（分岐）の動作比較" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.7: Resume は同じ履歴を続け、Fork は分岐を作り元のセッションを残す。</div>
        </div>
        <ul>
          <li><strong>Resume（再開）</strong>：セッション ID を保存し、人間承認待ちや長時間処理の中断後に、元の状態から安全に続行します。</li>
          <li><strong>Forking（分岐）</strong>：あるチェックポイントからセッションを複製し、異なる設計案（例：案Aのアルゴリズム vs 案Bのアルゴリズム）を元のコンテキストを汚さずに比較検証します。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading">実践コード: PreToolUse フックによる返金上限ガード</h2>
        <div class="code-block">
          <div class="code-header"><span>typescript — hooks_guardrail.ts</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>const refundPolicyHook = {
  event: "PreToolUse",
  matcher: "issue_refund",
  handler: async ({ toolInput }) => {
    const amount = Number(toolInput.amount_usd);
    if (amount > 500) {
      return {
        decision: "block",
        reason:
          "ポリシー違反: $500超の返金は自動実行不可。" +
          "escalate_to_supervisor ツールを使用してください。"
      };
    }
    return { decision: "allow" };
  }
};</code></pre>
        </div>

        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（Hooks で強制）</span>
            プロンプトにも方針を書きつつ、<code>PreToolUse</code> フックで金額上限をコード検証する。プロンプトインジェクションが起きても確実に遮断できる。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（プロンプト頼み）</span>
            「絶対に500ドル以上の返金ツールを呼ばないでください！」と大文字で強調するだけ。モデルの確率的逸脱や誘導攻撃を防げない。
          </div>
        </div>

        <div class="callout callout--warn">
          <div class="callout-title">Exam Trap: Session Forking の使いどころ</div>
          「大規模リファクタリングで2つの異なる設計アプローチを試し、良い方だけ採用したい。元の作業履歴は汚したくない」というシナリオが出たら、迷わず <strong>Session Forking（分岐）</strong> を選びます。
        </div>
      `
    },

    {
      id: 'd1-quiz',
      type: 'quiz',
      group: 'Domain 1: Agentic Architecture (27%)',
      title: 'Domain 1 シナリオ演習問題（全5問）',
      pages: [7, 8],
      chapterTag: 'Domain 1 演習',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      lead: 'Agentic Loop、Hub-and-Spoke、コンテキスト分離、Hooks、Session Forking に関する本番想定の設計判断問題です。',
      summaryNote: 'Domain 1 は配点 27% の最重要分野です。「決定論的制御（stop_reason / Hooks）」「サブエージェントの独立コンテキスト」「構造化ハンドオフ」の3本柱を確実に押さえましょう。',
      quizzes: [
        {
          id: 'd1-q1',
          label: 'D1-Q1',
          scenario: 'S1: Customer Support Agent',
          stem: 'カスタマーサポートエージェントが自律的にツールを呼び出して問い合わせを解決するループを実装しています。現在、応答テキストに「解決しました」という文字列が含まれるかでループを終了していますが、途中で文言が揺れて無限ループや早期終了が頻発しています。最も適切な修正はどれですか？',
          options: [
            'システムプロンプトで「完了時は必ず [FINISHED] と出力せよ」と強く指示し、正規表現で判定する',
            'API レスポンスの stop_reason を監視し、"tool_use" ならツール実行を継続、"end_turn" なら終了する（安全弁として最大反復回数も設定）',
            'ループの最大回数を 3 回に固定し、3 回目に到達した時点で常に終了する',
            '別の LLM インスタンスに毎ターン会話履歴を送り、タスクが完了したか二値分類させる'
          ],
          answer: 1,
          explanation: 'Task 1.1 の核心です。テキスト解析（[FINISHED] 等）はモデルの出力揺れに弱くアンチパターンです。API の <code>stop_reason</code>（<code>tool_use</code> / <code>end_turn</code>）で決定論的に制御し、最大反復回数は安全弁として併用します。',
          refSpread: 'd1-loops'
        },
        {
          id: 'd1-q2',
          label: 'D1-Q2',
          scenario: 'S3: Multi-Agent Research',
          stem: 'マルチエージェント調査システムで、Coordinator が3つの専門サブエージェント（市場調査・技術仕様・法規制）を Agent SDK の Task ツールで並列起動します。サブエージェントに渡すべきコンテキスト設計として最も適切なものはどれですか？',
          options: [
            'サブエージェントは親の会話履歴を自動継承するため、短い追加指示だけを送ればよい',
            '親の全会話履歴と全ツールログをそのままコピーして各サブエージェントへ渡す',
            'サブエージェントは独立コンテキストで開始されるため、各担当に必要な調査スコープ・確定済み事実・期待出力スキーマのみを明示的に渡す',
            'サブエージェント同士が直接チャットで情報交換できるようにメッシュ接続を構成する'
          ],
          answer: 2,
          explanation: 'Task 1.2 / 1.3 の重要原則です。サブエージェントは親コンテキストを自動継承しません。必要な情報だけを明示的に渡すことでトークン浪費とコンテキスト汚染を防ぎ、Coordinator がハブとして結果を統合します。',
          refSpread: 'd1-subagents'
        },
        {
          id: 'd1-q3',
          label: 'D1-Q3',
          scenario: 'S1: Customer Support Agent',
          stem: '返金処理ツール issue_refund を持つサポートエージェントにおいて、「$500 を超える返金は絶対に自動承認してはならず、上長エスカレーションが必要」というコンプライアンス要件があります。最も信頼性の高い実装はどれですか？',
          options: [
            'システムプロンプトの先頭と末尾の両方に「$500超の返金は禁止」と大文字で記載する',
            'Agent SDK の PreToolUse フックを登録し、issue_refund の金額パラメータが 500 を超える場合は実行をコードでブロックしてエスカレーションを促す',
            'Few-Shot 例として $600 の返金を断る会話サンプルを 5 件追加する',
            'モデルの temperature を 0 に設定し、プロンプト違反が起きないようにする'
          ],
          answer: 1,
          explanation: 'Task 1.5 の核心です。プロンプトや temperature=0 は確率的制御に過ぎず、プロンプトインジェクションや長い会話での逸脱を防げません。絶対的な業務ルールは <code>PreToolUse</code> フックで決定論的に強制します。',
          refSpread: 'd1-hooks'
        },
        {
          id: 'd1-q4',
          label: 'D1-Q4',
          scenario: 'S2: Code Generation',
          stem: '大規模なアーキテクチャ変更を進める際、現状の分析が完了したチェックポイントから「イベント駆動案」と「同期パイプライン案」の2つの実装方針を互いに干渉させず比較検証したいと考えています。最も適切なセッション管理手法はどれですか？',
          options: [
            '同一セッションで案Aを実装したあと、「今の変更を忘れて案Bを作って」と指示する',
            'Session Forking を使い、分析完了時点のセッションから2つの独立した分岐を作成してそれぞれ検証する',
            'コンテキストをすべてクリアし、毎回ゼロからリポジトリ全体を再分析させる',
            'PostToolUse フックでファイル書き込みをすべて無効化する'
          ],
          answer: 1,
          explanation: 'Task 1.7 のポイントです。<code>Session Forking</code> を使えば、分析済みコンテキストを共有したまま独立した探索ブランチを作れるため、失敗した試行の履歴で元のセッションを汚染せずに比較できます。',
          refSpread: 'd1-hooks'
        },
        {
          id: 'd1-q5',
          label: 'D1-Q5',
          scenario: 'S1: Customer Support Agent',
          stem: 'エージェントが複雑な請求トラブルを人間の専門担当者へエスカレーションする際、引き継ぎ品質を最大化するためのハンドオフ設計として最も適切なものはどれですか？',
          options: [
            'エージェントの自由記述による感想文だけをチケットに書き込む',
            'ツールログを含む生の JSON メッセージ履歴 200 ターン分をそのまま担当者画面に並べる',
            '顧客ID・検証済み事実・試行したツールと結果・エスカレーション理由を定義済みスキーマの構造化ペイロードとして引き継ぐ',
            '顧客に「最初から人間の担当者に説明し直してください」と案内してセッションを閉じる'
          ],
          answer: 2,
          explanation: 'Task 1.4 の構造化ハンドオフです。自由記述では必須項目が抜けやすく、生ログ丸投げは人間の負荷が高すぎます。スキーマ化された構造化サマリーにより、迅速かつ正確な引き継ぎを実現します。',
          refSpread: 'd1-subagents'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       PART 2: DOMAIN 2 (18%) — Tool Design & MCP Integration
       ---------------------------------------------------------------------- */
    {
      id: 'd2-tools',
      group: 'Domain 2: Tool Design & MCP (18%)',
      title: '2.1〜2.2 ツール設計・重複排除と MCP 構造化エラー',
      pages: [9, 10],
      chapterTag: 'Domain 2 / 18%',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      left: `
        <div class="chapter-kicker">Domain 2 — Tool Design &amp; MCP Integration (18%)</div>
        <h1 class="page-title">誤選択を防ぐツール設計と回復可能なエラー設計</h1>
        <p class="page-lead">Claude はツールのコード実装ではなく、<strong>ツール名・description・JSON Schema だけを見て</strong>呼び出しを判断します。したがって、ツールインターフェースの品質がそのままエージェントの精度を決めます。</p>

        <h2 class="section-heading"><span class="task-badge">Task 2.1</span> ツール定義の明確化と重複排除（De-overlapping）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図2.1 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d2-1-tool-boundaries.webp" alt="ツール設計の基本 — 責務が重複するツール群と明確に分離されたツール群の比較" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図2.1: 同じ責務のツールは重複して誤選択を生み、責務を明確に分離することでルーティング精度が向上する。</div>
        </div>
        <p>ツール数が増えたり役割が重複したりすると、モデルが誤ったツールを選ぶ <strong>Misrouting（誤ルーティング）</strong> が急増します。</p>
        <ul>
          <li><strong>Description に書くべき4要素</strong>：①何をするか ②いつ使うか ③いつ<em>使わないか</em>（類似ツールとの境界）④戻り値の形式と制約。</li>
          <li><strong>重複ツールの統合</strong>：<code>get_user_by_id</code> / <code>fetch_customer</code> / <code>lookup_account</code> のような重複を排除し、明確な単一ツールへ統合します。</li>
          <li><strong>厳密な型と Enum</strong>：自由文字列ではなく <code>enum</code> や明確なフォーマット例（例：<code>YYYY-MM-DD</code>）をスキーマに定義します。</li>
        </ul>

        <h2 class="section-heading"><span class="task-badge">Task 2.2</span> MCP 構造化エラー応答と <code>isError</code></h2>
        <div class="ed-diagram" role="img" aria-label="空の成功は isError false であり、isError true は構造化された失敗">
          <div class="ed-title"><span>MCP 応答の使い分け — 空の成功 vs 構造化エラー</span><span class="ed-subtitle">isError Flag Semantics</span></div>
          <div class="ed-grid-2">
            <div class="ed-card ed-card--good">
              <span class="ed-badge ed-badge--good">✓ 正常応答（0件ヒット）</span>
              <div class="ed-code">{
  <span class="k">"isError"</span>: <span class="v">false</span>,
  <span class="k">"results"</span>: []
}</div>
              <div class="ed-note">検索結果が0件でもシステム障害ではない。無駄なリトライループを防ぐ。</div>
            </div>
            <div class="ed-card ed-card--bad">
              <span class="ed-badge ed-badge--bad">! 構造化された失敗</span>
              <div class="ed-code">{
  <span class="k">"isError"</span>: <span class="v">true</span>,
  <span class="k">"category"</span>: <span class="v">"validation"</span>,
  <span class="k">"retryable"</span>: <span class="v">true</span>
}</div>
              <div class="ed-note">カテゴリと回復ヒントを返し、モデルが自律的に修正・再試行できる。</div>
            </div>
          </div>
          <div class="diagram-caption">図2.2: 空の結果は isError: false の成功であり、isError: true は回復判断できる構造化エラーを返す。</div>
        </div>
        <p>ツール実行が失敗したとき、例外でエージェント全体をクラッシュさせたり、「Error 500」とだけ返したりしてはいけません。MCP の <strong><code>isError: true</code></strong> とともに、エージェントが次の行動を判断できる<strong>構造化エラーカテゴリ</strong>を返します。</p>
        <table class="ref-table">
          <thead>
            <tr><th>エラーカテゴリ</th><th>エージェントの適切なアクション</th></tr>
          </thead>
          <tbody>
            <tr><td><code>transient</code>（一時障害・429/503）</td><td>バックオフ後に再試行、または縮退運転</td></tr>
            <tr><td><code>validation</code>（入力パラメータ不備）</td><td>不足・不正項目を修正して再呼び出し</td></tr>
            <tr><td><code>not_found</code>（対象データ不在）</td><td>別キーで再検索、またはユーザーへ確認</td></tr>
            <tr><td><code>permission</code>（権限不足・ポリシー違反）</td><td>再試行せず即座に人間へエスカレーション</td></tr>
          </tbody>
        </table>
      `,
      right: `
        <h2 class="section-heading">実践コード: 回復アクション付き MCP 構造化エラー</h2>
        <div class="code-block">
          <div class="code-header"><span>json — mcp_tool_error_response.json</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>{
  "isError": true,
  "content": [
    {
      "type": "text",
      "text": "{\\"category\\": \\"validation\\", \\"retryable\\": true, \\"field\\": \\"order_id\\", \\"message\\": \\"order_id must match ORD-XXXXXX format\\", \\"hint\\": \\"Call lookup_orders_by_email first to obtain a valid order_id.\\"}"
    }
  ]
}</code></pre>
        </div>

        <h2 class="section-heading">設計判断: Tool Description の比較</h2>
        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（境界が明確）</span>
            「確定済み注文の詳細（金額・配送状況）を取得する。注文ID（ORD-XXXXXX）が必須。IDが不明な場合は先に <code>search_orders_by_email</code> を使用すること。返金実行には使わないこと。」
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（曖昧・重複）</span>
            「注文情報を扱います。」（検索・取得・更新のどれか不明で、他の注文関連ツールと誤選択が起きる）
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: 空結果とエラーの区別</div>
          検索ツールで「該当件数 0 件」だった場合はシステム障害（<code>isError: true</code>）ではなく、<strong>正常応答（<code>isError: false</code>, <code>results: []</code>）</strong>として返すのが原則です。これによりモデルが無駄なリトライを繰り返すのを防げます。
        </div>
      `
    },

    {
      id: 'd2-mcp',
      group: 'Domain 2: Tool Design & MCP (18%)',
      title: '2.3〜2.5 tool_choice・MCP 統合・組み込みツール選定',
      pages: [11, 12],
      chapterTag: 'Domain 2 / 18%',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      left: `
        <div class="chapter-kicker">Domain 2 — tool_choice, MCP &amp; Built-in Tools</div>
        <h1 class="page-title">ツール配分・MCP アーキテクチャと最小権限設計</h1>

        <h2 class="section-heading"><span class="task-badge">Task 2.3</span> ツール配分と <code>tool_choice</code> モード</h2>
        <div class="ed-diagram" role="img" aria-label="tool_choice の auto、any、tool 指定と拡張思考との併用制約">
          <div class="ed-title"><span>tool_choice 3モードと Extended Thinking 制約</span><span class="ed-subtitle">Tool Selection Control</span></div>
          <div class="ed-grid-3">
            <div class="ed-card ed-card--good">
              <span class="ed-badge ed-badge--good">auto（標準）</span>
              <div class="ed-note">ツール呼出か通常回答かを Claude が自律判断。</div>
              <span class="ed-pill">思考併用: OK</span>
            </div>
            <div class="ed-card ed-card--warn">
              <span class="ed-badge ed-badge--warn">any（いずれか必須）</span>
              <div class="ed-note">登録ツールのどれか1つを必ず呼び出させる。</div>
              <span class="ed-pill">思考併用: 制約あり</span>
            </div>
            <div class="ed-card ed-card--accent">
              <span class="ed-badge ed-badge--accent">tool（名前指定）</span>
              <div class="ed-note">特定ツール <code>X</code> を強制。構造化抽出に最適。</div>
              <span class="ed-pill">思考併用: 制約あり</span>
            </div>
          </div>
          <div class="diagram-caption">図2.3: tool と any の強制は拡張思考との併用に制約があり、通常の対話は auto を基本とする。</div>
        </div>
        <p>1つのエージェントに 20〜30 個のツールを渡すと、スキーマだけで大量のトークンを消費し選択精度も急落します。各エージェントには責務に必要な <strong>最小限のツール（目安 4〜5 個程度）</strong> だけを配分します。</p>
        <table class="ref-table">
          <thead>
            <tr><th><code>tool_choice</code></th><th>動作と使いどころ</th></tr>
          </thead>
          <tbody>
            <tr><td><code>{"type": "auto"}</code></td><td>デフォルト。ツールを使うかテキスト回答するか Claude が自律判断。</td></tr>
            <tr><td><code>{"type": "any"}</code></td><td>登録ツールのうち<strong>必ずいずれか1つ</strong>を呼び出させる（ルーティング・分類強制）。</td></tr>
            <tr><td><code>{"type": "tool", "name": "X"}</code></td><td>特定ツール <code>X</code> の呼び出しを強制（構造化データ抽出スキーマ強制に最適）。</td></tr>
          </tbody>
        </table>

        <h2 class="section-heading"><span class="task-badge">Task 2.4</span> Model Context Protocol（MCP）と <code>.mcp.json</code></h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図2.4 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d2-4-mcp-architecture.webp" alt="MCP アーキテクチャ — Host App、MCP Client (.mcp.json)、MCP Server 群の構成" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図2.4: App は MCP クライアント経由でサーバーにつながり、.mcp.json はクライアント側の設定である。</div>
        </div>
        <p>MCP は Claude と外部データソース・SaaS・社内システムを標準プロトコルで接続します。3つのプリミティブを適切に使い分けます。</p>
        <ul>
          <li><strong>Tools</strong>：副作用や検索実行を伴うアクション（モデル制御）。</li>
          <li><strong>Resources</strong>：ドキュメント・DB スキーマ・ログ等の読み取り専用コンテキスト（アプリ／クライアント制御）。</li>
          <li><strong>Prompts</strong>：ユーザーが明示的に呼び出す再利用可能なプロンプトテンプレート。</li>
        </ul>
        <p>チーム共有設定はプロジェクト直下の <code>.mcp.json</code> に記述し、トークン等の秘密情報は必ず <code>\${ENV_VAR}</code> で環境変数から注入します。</p>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 2.5</span> 組み込みツールの安全な選定</h2>
        <div class="ed-diagram" role="img" aria-label="影響範囲の小さい専用ツールを優先し、探索に Bash を乱用しない">
          <div class="ed-title"><span>最小権限のツール選定（Blast Radius 最小化）</span><span class="ed-subtitle">Dedicated Tools First</span></div>
          <div class="ed-layers">
            <div class="ed-layer" data-tone="sage">
              <div class="ed-layer-name">1. 探索・読み取り</div>
              <div class="ed-layer-path">Glob / Grep / Read（副作用なし）</div>
              <span class="ed-pill">最優先</span>
            </div>
            <div class="ed-layer" data-tone="slate">
              <div class="ed-layer-name">2. ファイル編集</div>
              <div class="ed-layer-path">Edit（差分修正） / Write（新規作成）</div>
              <span class="ed-pill">範囲限定</span>
            </div>
            <div class="ed-layer" data-tone="amber">
              <div class="ed-layer-name">3. シェル実行</div>
              <div class="ed-layer-path">制限付き Bash（テスト・ビルドのみ）</div>
              <span class="ed-pill">必要時のみ</span>
            </div>
          </div>
          <div class="diagram-caption">図2.5: 調べる仕事は Glob・Grep・Read を使い、Bash はシェルが不可欠な作業だけに限る。</div>
        </div>
        <p>Claude Code や Agent SDK の組み込みツールは、用途に応じて<strong>最も影響範囲（Blast Radius）が小さい専用ツール</strong>を選びます。</p>
        <table class="ref-table">
          <thead>
            <tr><th>用途</th><th>推奨ツール</th><th>避けるべきアンチパターン</th></tr>
          </thead>
          <tbody>
            <tr><td>ファイル名パターン検索</td><td><code>Glob</code></td><td><code>Bash("find ...")</code> の乱用</td></tr>
            <tr><td>コード内容の検索</td><td><code>Grep</code></td><td>全ファイルを <code>Read</code> して目視検索</td></tr>
            <tr><td>既存ファイルの部分修正</td><td><code>Edit</code></td><td><code>Write</code> でファイル全体を書き直す</td></tr>
            <tr><td>新規ファイル作成</td><td><code>Write</code></td><td><code>Bash("cat <<EOF > ...")</code></td></tr>
            <tr><td>テスト・ビルド実行</td><td>制限付き <code>Bash</code></td><td>読み取り専用エージェントへの Bash 付与</td></tr>
          </tbody>
        </table>

        <div class="code-block">
          <div class="code-header"><span>json — .mcp.json (プロジェクト共有・秘密情報分離)</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>{
  "mcpServers": {
    "internal-docs": {
      "command": "npx",
      "args": ["-y", "@company/mcp-docs-server"],
      "env": {
        "DOCS_API_TOKEN": "\${DOCS_API_TOKEN}"
      }
    }
  }
}</code></pre>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: <code>tool_choice: "tool"</code> と Extended Thinking</div>
          特定ツールを強制する <code>tool_choice: {"type": "tool", ...}</code> や <code>any</code> は、構造化抽出などで強力ですが、自由な会話応答や一部機能（拡張思考など）との組み合わせ制約に注意が必要です。通常対話では <code>auto</code> を基本とします。
        </div>
      `
    },

    {
      id: 'd2-quiz',
      type: 'quiz',
      group: 'Domain 2: Tool Design & MCP (18%)',
      title: 'Domain 2 シナリオ演習問題（全4問）',
      pages: [13, 14],
      chapterTag: 'Domain 2 演習',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      lead: 'ツール設計の重複排除、MCP 構造化エラー、tool_choice、.mcp.json、組み込みツール選定を問う実践問題です。',
      summaryNote: 'Domain 2 では「ツール説明文の境界明確化」「isError による回復可能な構造化エラー」「最小権限のツール配分」が頻出の正解パターンです。',
      quizzes: [
        {
          id: 'd2-q1',
          label: 'D2-Q1',
          scenario: 'S4: Developer Productivity',
          stem: '開発支援エージェントに 18 個のツールを登録したところ、似た名前のチケット検索ツールとドキュメント検索ツールを頻繁に取り違える（Misrouting）問題が発生しています。最も効果的な対策はどれですか？',
          options: [
            'モデルにより強い指示を出すため、システムプロンプトを 3 倍の長さに増やす',
            '重複するツールを統合・削減してエージェントごとのツール数を絞り込み、各 description に用途・前提条件・使わないべきケースを明記する',
            'すべてのリクエストで tool_choice を "any" に固定する',
            'ツール名をすべて tool_1, tool_2 のような連番に変更する'
          ],
          answer: 1,
          explanation: 'Task 2.1 / 2.3 の基本です。ツール数の削減（重複排除）と明確な境界記述が Misrouting 解消の王道です。',
          refSpread: 'd2-tools'
        },
        {
          id: 'd2-q2',
          label: 'D2-Q2',
          scenario: 'S1: Customer Support Agent',
          stem: 'MCP ツールが外部在庫 API を呼び出した際にレート制限（HTTP 429）エラーが発生しました。エージェントが適切にリカバリまたは縮退判断できるようにするための最善の応答設計はどれですか？',
          options: [
            'MCP サーバー側で未処理例外を投げ、プロセスを即座に終了させる',
            'isError: true とともに、エラーカテゴリ（transient）、再試行可否（retryable: true）、待機目安や代替手段を構造化テキストで返す',
            'isError: false として空文字列 "" を返し、エラーを隠蔽する',
            '生のスタックトレース 200 行をそのまま返す'
          ],
          answer: 1,
          explanation: 'Task 2.2 の核心です。<code>isError: true</code> と構造化カテゴリ（transient vs permission 等）を返すことで、エージェントが再試行すべきか人間へ引き継ぐべきかを正確に判断できます。',
          refSpread: 'd2-tools'
        },
        {
          id: 'd2-q3',
          label: 'D2-Q3',
          scenario: 'S6: Structured Data Extraction',
          stem: '請求書 PDF のテキストから必ず定義済みの JSON スキーマ（extract_invoice ツール）でデータを抽出させ、モデルが雑談テキストだけを返して終了するのを防ぎたいと考えています。最も適切な API 設定はどれですか？',
          options: [
            'tool_choice を {"type": "auto"} に設定する',
            'tool_choice を {"type": "tool", "name": "extract_invoice"} に設定する',
            'ツールを使わず「JSON だけで返して」とプロンプトに書く',
            'max_tokens を 100 に制限する'
          ],
          answer: 1,
          explanation: 'Task 2.3 / 4.3 の連携ポイントです。特定の構造化スキーマ出力を確実に強制したい場合は <code>tool_choice: {"type": "tool", "name": "..."}</code> を使用します。',
          refSpread: 'd2-mcp'
        },
        {
          id: 'd2-q4',
          label: 'D2-Q4',
          scenario: 'S4: Developer Productivity',
          stem: 'リポジトリ内の大規模コードベースを調査する「読み取り専用リサーチエージェント」に付与する組み込みツールの組み合わせとして、最小権限と効率の両面で最も適切なものはどれですか？',
          options: [
            'Bash のみを付与し、find / grep / cat をすべてシェルで実行させる',
            'Read, Write, Edit, Bash のすべてを付与する',
            'Glob, Grep, Read のみを付与し、Write / Edit / Bash は付与しない',
            'Write と Edit のみを付与する'
          ],
          answer: 2,
          explanation: 'Task 2.5 の原則です。探索・読解には専用の <code>Glob</code> / <code>Grep</code> / <code>Read</code> を使い、不要な書き込み・シェル実行権限（Write / Edit / Bash）を外すことで安全性を担保します。',
          refSpread: 'd2-mcp'
        }
      ]
    }
  ]
};
