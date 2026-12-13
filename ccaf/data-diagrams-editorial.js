/* ==========================================================================
   CCAF Editorial Diagrams Library (All 31 Figures)
   Theme-adaptive HTML/CSS/SVG diagrams selectable via Aa -> 図解スタイル
   ========================================================================== */

window.EDITORIAL_DIAGRAMS = {
  'd1-1-agentic-loop': `
    <div class="ed-diagram" role="img" aria-label="Agentic Loop — stop_reason による3分岐制御">
      <div class="ed-title"><span>Agentic Loop — stop_reason による3分岐制御</span><span class="ed-subtitle">Deterministic Loop Control</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-flow-node--dark">
          <span class="ed-badge ed-badge--accent">推論</span>
          <div class="ed-node-title">messages.create()</div>
          <div class="ed-note"><code>stop_reason</code> で次アクションを決定</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-layers" style="flex:1.45;">
          <div class="ed-card ed-card--accent" style="padding:6px 8px;">
            <div class="ed-node-title"><code>tool_use</code> → ツール実行＆再投入</div>
            <div class="ed-note"><code>tool_result</code> を追記して次ターンへ継続</div>
          </div>
          <div class="ed-card ed-card--good" style="padding:6px 8px;">
            <div class="ed-node-title"><code>end_turn</code> → 正常終了</div>
            <div class="ed-note">最終回答テキストを返却</div>
          </div>
          <div class="ed-card ed-card--warn" style="padding:6px 8px;">
            <div class="ed-node-title"><code>max_tokens</code> → 途中切断</div>
            <div class="ed-note">継続・要約・上限見直しを明示処理</div>
          </div>
        </div>
      </div>
    </div>`,

  'd1-2-hub-spoke': `
    <div class="ed-diagram" role="img" aria-label="Hub-and-Spoke（採用）と交差メッシュ（罠）の比較">
      <div class="ed-title"><span>マルチエージェント構造：Hub-and-Spoke vs. 交差メッシュ</span><span class="ed-subtitle">Coordinator Pattern</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 採用：Hub-and-Spoke</span>
          <div class="ed-note"><strong>Coordinator（ハブ）</strong>がタスク分解・並列委譲・結果統合を一元管理。各スポークはハブとのみ通信するため状態追跡と障害切り分けが明快。</div>
        </div>
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 罠：交差メッシュ</span>
          <div class="ed-note">サブエージェント同士が直接呼び合い、無限ループ・責任曖昧化・状態不整合が発生しデバッグ不能になる。</div>
        </div>
      </div>
    </div>`,

  'd1-3-context-isolation': `
    <div class="ed-diagram" role="img" aria-label="サブエージェントのコンテキスト分離と明示渡し">
      <div class="ed-title"><span>サブエージェントのコンテキスト分離</span><span class="ed-subtitle">Explicit Minimal Handoff</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">親 Coordinator</span>
          <div class="ed-node-title">長い会話履歴</div>
          <div class="ed-note">自動継承はされない</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">明示ペイロード</span>
          <div class="ed-node-title">最小タスク指示</div>
          <div class="ed-note">目的・前提事実・出力スキーマのみ渡す</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">独立 Subagent</span>
          <div class="ed-node-title">クリーンな推論</div>
          <div class="ed-note">ノイズゼロで並列実行</div>
        </div>
      </div>
    </div>`,

  'd1-4-structured-handoff': `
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
    </div>`,

  'd1-5-hooks-pipeline': `
    <div class="ed-diagram" role="img" aria-label="PreToolUse と PostToolUse Hooks による決定論的ガードレール">
      <div class="ed-title"><span>Agent SDK Hooks 実行パイプライン</span><span class="ed-subtitle">PreToolUse / PostToolUse Gate</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">Claude</span>
          <div class="ed-node-title">ツール呼出要求</div>
          <div class="ed-note"><code>issue_refund($650)</code></div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">PreToolUse</span>
          <div class="ed-node-title">決定論的コード検査</div>
          <div class="ed-note">上限超過なら実行前に遮断＆承認要求</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">PostToolUse</span>
          <div class="ed-node-title">出力正規化・監査</div>
          <div class="ed-note">PII マスキング・ログ記録後に返却</div>
        </div>
      </div>
    </div>`,

  'd1-6-fanout-fanin': `
    <div class="ed-diagram" role="img" aria-label="Fan-out と Fan-in による意味論的並列分解と統合">
      <div class="ed-title"><span>意味論的分解（Fan-out）＆統合（Fan-in）</span><span class="ed-subtitle">Parallel Research Orchestration</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-flow-node--dark">
          <span class="ed-badge ed-badge--accent">Fan-out</span>
          <div class="ed-node-title">Coordinator</div>
          <div class="ed-note">独立サブタスクへ分解</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-layers" style="flex:1.25;">
          <div class="ed-card" style="padding:5px 8px;"><div class="ed-node-title">Subagent 1: 市場調査</div></div>
          <div class="ed-card" style="padding:5px 8px;"><div class="ed-node-title">Subagent 2: 競合価格</div></div>
          <div class="ed-card" style="padding:5px 8px;"><div class="ed-node-title">Subagent 3: 規制確認</div></div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">Fan-in</span>
          <div class="ed-node-title">検証・統合</div>
          <div class="ed-note">出典保持＆重複排除</div>
        </div>
      </div>
    </div>`,

  'd1-7-resume-fork': `
    <div class="ed-diagram" role="img" aria-label="Session Resume と Fork の使い分け">
      <div class="ed-title"><span>Session 管理：Resume（継続） vs. Fork（分岐実験）</span><span class="ed-subtitle">Session Lifecycle</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">Resume（継続再開）</span>
          <div class="ed-note">同一セッション ID の履歴をそのまま引き継ぎ、中断した調査や実装の続きを効率よく進める。</div>
        </div>
        <div class="ed-card ed-card--accent">
          <span class="ed-badge ed-badge--accent">Fork（チェックポイント分岐）</span>
          <div class="ed-note">共通の分析済みコンテキストを保ったまま別ブランチへ複製し、案 A / 案 B の設計比較を安全に試す。</div>
        </div>
      </div>
    </div>`,

  'd2-1-tool-boundaries': `
    <div class="ed-diagram" role="img" aria-label="重複ツール（誤選択）と責務分離ツール（高精度）の比較">
      <div class="ed-title"><span>ツール設計：重複排除（De-overlapping）</span><span class="ed-subtitle">Prevent Misrouting</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 罠：責務重複</span>
          <div class="ed-code">get_user_by_id / fetch_customer / lookup_account</div>
          <div class="ed-note">似たツールが乱立し、モデルが誤選択（Misrouting）を繰り返す。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 採用：明確な単一責務</span>
          <div class="ed-code">search_orders_by_email / get_order_details</div>
          <div class="ed-note">「いつ使うか・使わないか」を description に明記し 4〜5 個に厳選。</div>
        </div>
      </div>
    </div>`,

  'd2-2-iserror-contract': `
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
    </div>`,

  'd2-3-tool-choice': `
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
    </div>`,

  'd2-4-mcp-architecture': `
    <div class="ed-diagram" role="img" aria-label="MCP Host・Client・Server の標準プロトコル構成">
      <div class="ed-title"><span>MCP（Model Context Protocol）3層構成</span><span class="ed-subtitle">Tools / Resources / Prompts</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-flow-node--dark">
          <span class="ed-badge ed-badge--accent">Host / Client</span>
          <div class="ed-node-title">Claude / IDE</div>
          <div class="ed-note">JSON-RPC 2.0 で統一接続</div>
        </div>
        <div class="ed-flow-arrow">⇄</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">MCP Server</span>
          <div class="ed-node-title">Tools / Resources</div>
          <div class="ed-note">秘密情報は <code>\${ENV_VAR}</code> 分離</div>
        </div>
        <div class="ed-flow-arrow">⇄</div>
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">外部基盤</span>
          <div class="ed-node-title">DB / GitHub / API</div>
          <div class="ed-note">最小権限スコープで実行</div>
        </div>
      </div>
    </div>`,

  'd2-5-builtin-tools': `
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
    </div>`,

  'd3-1-claudemd-hierarchy': `
    <div class="ed-diagram" role="img" aria-label="CLAUDE.md の4階層構造（個人・チーム共有・ローカル・サブシステム）">
      <div class="ed-title"><span>CLAUDE.md 4階層スコープ</span><span class="ed-subtitle">Scope Hierarchy</span></div>
      <div class="ed-layers">
        <div class="ed-layer" data-tone="slate">
          <div class="ed-layer-name">1. 個人グローバル</div>
          <div class="ed-layer-path">~/.claude/CLAUDE.md</div>
          <span class="ed-pill">全リポ共通・個人設定</span>
        </div>
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">2. チーム共有</div>
          <div class="ed-layer-path">./CLAUDE.md</div>
          <span class="ed-pill">Git 管理・ビルド/規約</span>
        </div>
        <div class="ed-layer" data-tone="amber">
          <div class="ed-layer-name">3. ローカル個人</div>
          <div class="ed-layer-path">./CLAUDE.local.md</div>
          <span class="ed-pill">.gitignore・手元環境</span>
        </div>
        <div class="ed-layer" data-tone="dark">
          <div class="ed-layer-name">4. サブシステム</div>
          <div class="ed-layer-path">./subdir/CLAUDE.md</div>
          <span class="ed-pill">ディレクトリ固有規約</span>
        </div>
      </div>
    </div>`,

  'd3-2-commands-vs-skills': `
    <div class="ed-diagram" role="img" aria-label="スラッシュコマンドはユーザーが明示的に起動し、スキルはタスク一致時に遅延ロードされる">
      <div class="ed-title"><span>Slash Commands vs. Agent Skills</span><span class="ed-subtitle">Explicit Trigger vs. On-Demand Discovery</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--accent">
          <span class="ed-badge ed-badge--dark">Slash Command</span>
          <div class="ed-code">.claude/commands/review-pr.md</div>
          <div class="ed-note"><strong>起動：</strong>ユーザーが <code>/review-pr</code> と明示入力。<br><code>$ARGUMENTS</code> で引数を受け取り即時実行。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">Agent Skill</span>
          <div class="ed-code">.claude/skills/audit/SKILL.md</div>
          <div class="ed-note"><strong>起動：</strong>タスク内容が <code>description</code> に一致した時だけ遅延ロード（コンテキスト節約）。</div>
        </div>
      </div>
    </div>`,

  'd3-3-path-rules': `
    <div class="ed-diagram" role="img" aria-label="paths の glob パターンに一致したファイルだけ対象ルールが読み込まれる">
      <div class="ed-title"><span>パス条件付きルール適用（Glob Matching）</span><span class="ed-subtitle">.claude/rules/api-handlers.md</span></div>
      <div class="ed-code"><span class="k">paths:</span> [<span class="v">"src/api/**/*.ts"</span>, <span class="v">"src/routes/**/*.ts"</span>]</div>
      <div class="ed-grid-2" style="margin-top:8px;">
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 一致 → ルール読込</span>
          <div class="ed-layer-path">src/api/handler.ts</div>
        </div>
        <div class="ed-card">
          <span class="ed-badge ed-badge--bad">✕ 不一致 → スキップ</span>
          <div class="ed-layer-path">web/App.tsx</div>
        </div>
      </div>
    </div>`,

  'd3-4-plan-mode': `
    <div class="ed-diagram" role="img" aria-label="Plan Mode は読み取り専用の計画作成から人間承認を経て編集実行へ進む">
      <div class="ed-title"><span>Plan Mode ワークフロー</span><span class="ed-subtitle">Read-Only Exploration → Approval → Edit</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">1. 探索・計画</span>
          <div class="ed-node-title">Read-Only 解析</div>
          <div class="ed-note">ファイルを変更せず影響範囲と手順を立案</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">2. 承認ゲート</span>
          <div class="ed-node-title">人間レビュー</div>
          <div class="ed-note">設計方針・変更対象を事前合意</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">3. 実行</span>
          <div class="ed-node-title">編集＆テスト</div>
          <div class="ed-note">承認済み計画に沿って安全に実装</div>
        </div>
      </div>
    </div>`,

  'd3-5-tdd-loop': `
    <div class="ed-diagram" role="img" aria-label="Red（失敗テスト）から Green（最小実装）、Refactor（整理）へ回る TDD サイクル">
      <div class="ed-title"><span>TDD 検証サイクル（Red → Green → Refactor）</span><span class="ed-subtitle">Verifiable Iteration Loop</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-card--bad">
          <span class="ed-badge ed-badge--bad">1. Red</span>
          <div class="ed-node-title">失敗するテスト</div>
          <div class="ed-note">期待仕様をテストで先に定義し失敗を確認</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">2. Green</span>
          <div class="ed-node-title">最小限の実装</div>
          <div class="ed-note">テストを通過させる最短コードを書く</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">3. Refactor</span>
          <div class="ed-node-title">構造の整理</div>
          <div class="ed-note">テスト通過を維持しつつ設計を改善</div>
        </div>
      </div>
    </div>`,

  'd3-6-cicd-headless': `
    <div class="ed-diagram" role="img" aria-label="CI/CD での Claude Code 非対話ヘッドレス実行パイプライン">
      <div class="ed-title"><span>CI/CD ヘッドレス実行（Non-Interactive -p）</span><span class="ed-subtitle">Automated PR Review Pipeline</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">1. 入力</span>
          <div class="ed-node-title"><code>git diff</code></div>
          <div class="ed-note">対象 PR の差分のみ供給</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">2. 実行</span>
          <div class="ed-node-title"><code>claude -p</code></div>
          <div class="ed-note"><code>--output-format json</code>＋最小権限</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">3. 出力</span>
          <div class="ed-node-title">JSON 判定・投稿</div>
          <div class="ed-note">PR コメント＆ゲート合否</div>
        </div>
      </div>
    </div>`,

  'd4-1-explicit-criteria': `
    <div class="ed-diagram" role="img" aria-label="曖昧なラベルは偽陽性を通し、明示的基準つきカテゴリは偽陽性を遮断する">
      <div class="ed-title"><span>評価ルーブリックによる偽陽性（ノイズ）遮断</span><span class="ed-subtitle">Explicit Rubric vs. Vague Prompt</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 曖昧な指示</span>
          <div class="ed-code">「バグや改善点を全部見つけて」</div>
          <div class="ed-note">命名の好み・推測まで通知 → <strong>偽陽性（False Positive）が大量通過</strong>し無視される。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 基準つきカテゴリ定義</span>
          <div class="ed-code">&lt;criteria&gt;critical / high / ignore&lt;/criteria&gt;</div>
          <div class="ed-note">境界例＋除外条件（Negative Criteria）を明示 → <strong>偽陽性を正確に遮断</strong>。</div>
        </div>
      </div>
    </div>`,

  'd4-2-few-shot-edge': `
    <div class="ed-diagram" role="img" aria-label="Few-Shot は易しい典型例ではなく境界・欠損・曖昧ケースに絞って与える">
      <div class="ed-title"><span>Few-Shot 例の選定基準（2〜5件の厳選）</span><span class="ed-subtitle">High-Leverage Examples</span></div>
      <div class="ed-grid-2">
        <div class="ed-card">
          <span class="ed-badge ed-badge--bad">効果薄：易しい典型例</span>
          <div class="ed-note">モデルが最初から正解できる単純例を並べてもトークン浪費になるだけ。</div>
        </div>
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">★ ここに集中：難所ケース</span>
          <div class="ed-note"><strong>境界値・項目欠損（null）・曖昧表現</strong>の入出力ペアを 2〜5 件示す。</div>
        </div>
      </div>
    </div>`,

  'd4-3-nullable-schema': `
    <div class="ed-diagram" role="img" aria-label="strict JSON schema では欠損しうる項目を nullable にして捏造を防ぐ">
      <div class="ed-title"><span>Strict JSON Schema — Nullable による捏造防止</span><span class="ed-subtitle">Shape ≠ Truth</span></div>
      <div class="ed-grid-2">
        <div class="ed-card">
          <span class="ed-badge ed-badge--dark">常に存在する根拠</span>
          <div class="ed-code"><span class="k">source_quote</span>: <span class="v">"string"</span></div>
          <div class="ed-note">原文からの直接引用は <code>required</code> かつ non-null で根拠を固定。</div>
        </div>
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">欠損しうる抽出項目</span>
          <div class="ed-code"><span class="k">invoice_date</span>: [<span class="v">"string"</span>, <span class="v">"null"</span>]
<span class="k">total_amount</span>: [<span class="v">"number"</span>, <span class="v">"null"</span>]</div>
          <div class="ed-note">原文に無ければ <code>null</code> を許容し、架空値の捏造を防ぐ。</div>
        </div>
      </div>
    </div>`,

  'd4-4-validation-retry': `
    <div class="ed-diagram" role="img" aria-label="生成・意味的バリデーション・エラー付き再生成のフィードバックループ">
      <div class="ed-title"><span>Retry-with-Feedback 検証ループ</span><span class="ed-subtitle">Semantic Validation Loop</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">1. 生成</span>
          <div class="ed-node-title">構造化抽出</div>
          <div class="ed-note">JSON スキーマ準拠で出力</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">2. 検証</span>
          <div class="ed-node-title">意味的バリデータ</div>
          <div class="ed-note">小計合計＝総額等をコード検査</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--bad">
          <span class="ed-badge ed-badge--bad">不合格時</span>
          <div class="ed-node-title">エラー返却→再生成</div>
          <div class="ed-note">上限（2〜3回）超過は人間レビュー</div>
        </div>
      </div>
    </div>`,

  'd4-5-message-batches': `
    <div class="ed-diagram" role="img" aria-label="Message Batches API へ投入し非同期待機後に custom_id で結果を回収する">
      <div class="ed-title"><span>Message Batches API 非同期パイプライン</span><span class="ed-subtitle">50% Cost Reduction / 24h SLA</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">1. 投入</span>
          <div class="ed-node-title">batches.create()</div>
          <div class="ed-note">各件に一意の <code>custom_id</code> を付与</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--warn">2. 非同期処理</span>
          <div class="ed-node-title">最大24時間 SLA</div>
          <div class="ed-note">通常 API の半額で大量処理</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">3. 回収</span>
          <div class="ed-node-title">結果JSONL取得</div>
          <div class="ed-note"><code>custom_id</code> で順不同結果を突合</div>
        </div>
      </div>
    </div>`,

  'd4-6-independent-review': `
    <div class="ed-diagram" role="img" aria-label="生成インスタンスと独立レビューのコンテキストを完全分離し観点別パスで検査する">
      <div class="ed-title"><span>Multi-Instance 独立レビュー構成</span><span class="ed-subtitle">Context-Isolated Aspect Passes</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-flow-node--dark" style="flex:0.9;">
          <span class="ed-badge ed-badge--accent">Author</span>
          <div class="ed-node-title">生成側</div>
          <div class="ed-note">コード・回答を作成</div>
        </div>
        <div class="ed-divider-wall"><span>履歴<br>分離</span></div>
        <div class="ed-layers" style="flex:1.45;">
          <div class="ed-card ed-card--warn" style="padding:6px 8px;">
            <div class="ed-node-title">独立 Pass 1：セキュリティ</div>
            <div class="ed-note">新規セッションで脆弱性のみ検査</div>
          </div>
          <div class="ed-card ed-card--accent" style="padding:6px 8px;">
            <div class="ed-node-title">独立 Pass 2：ロジック・境界</div>
            <div class="ed-note">新規セッションで整合性のみ検査</div>
          </div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good" style="flex:0.85;">
          <span class="ed-badge ed-badge--good">統合</span>
          <div class="ed-node-title">最終判定</div>
          <div class="ed-note">自己バイアス排除</div>
        </div>
      </div>
    </div>`,

  'd5-1-lost-in-the-middle': `
    <div class="ed-diagram" role="img" aria-label="長いコンテキストでは中盤の注意力が薄れるため、Case Facts を先頭と末尾に固定する">
      <div class="ed-title"><span>Lost-in-the-Middle 対策 — Case Facts 固定配置</span><span class="ed-subtitle">Attention U-Curve &amp; Anchoring</span></div>
      <svg class="ed-svg-clean" viewBox="0 0 520 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="d51-u-alt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#C15F3C" stop-opacity="0.22"/>
            <stop offset="50%" stop-color="#B6B1A6" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#C15F3C" stop-opacity="0.22"/>
          </linearGradient>
        </defs>
        <path d="M16 18 C115 18, 170 84, 260 84 C350 84, 405 18, 504 18 L504 102 L16 102 Z" fill="url(#d51-u-alt)"/>
        <path d="M16 18 C115 18, 170 84, 260 84 C350 84, 405 18, 504 18" fill="none" stroke="#C15F3C" stroke-width="2.2"/>
        <rect x="16" y="42" width="128" height="54" rx="7" fill="#141413"/>
        <text x="80" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FAF9F5">Case Facts</text>
        <text x="80" y="83" text-anchor="middle" font-size="9.5" fill="#D97757">先頭固定（Cache対象）</text>
        <rect x="164" y="62" width="192" height="34" rx="6" fill="#FFFFFF" stroke="#D5D0C3" stroke-dasharray="4 3"/>
        <text x="260" y="83" text-anchor="middle" font-size="10.5" font-weight="600" fill="#77746C">中盤：長文履歴（注意力が低下）</text>
        <rect x="376" y="42" width="128" height="54" rx="7" fill="#141413"/>
        <text x="440" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FAF9F5">Case Facts</text>
        <text x="440" y="83" text-anchor="middle" font-size="9.5" fill="#D97757">末尾再掲（Recency）</text>
      </svg>
    </div>`,

  'd5-2-objective-escalation': `
    <div class="ed-diagram" role="img" aria-label="自己申告の確信度は較正されておらず棄却し、客観的トリガーでエスカレーションを決める">
      <div class="ed-title"><span>エスカレーション判定の設計</span><span class="ed-subtitle">Objective Triggers Only</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 罠：自己申告の確信度</span>
          <div class="ed-code"><span class="m">confidence: "95%" → 自動続行</span></div>
          <div class="ed-note">LLM の自己申告スコアは未較正。誤答時でも高確信度を返し、重大事故を見逃す。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 採用：客観的トリガー</span>
          <div class="ed-code">返金額 &gt; 上限 / ポリシー例外
必須情報欠落 / 権限エラー / 人間要求</div>
          <div class="ed-note">決定論的な条件一致で確実に人間オペレーターへ引き継ぐ。</div>
        </div>
      </div>
    </div>`,

  'd5-3-graceful-degradation': `
    <div class="ed-diagram" role="img" aria-label="失敗したサブエージェントは構造化エラーを返し、Coordinator は縮退運転で継続する">
      <div class="ed-title"><span>構造化エラー伝播と縮退運転（Graceful Degradation）</span><span class="ed-subtitle">No Silent Failure / No Total Crash</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-card--bad">
          <span class="ed-badge ed-badge--bad">Subagent 失敗</span>
          <div class="ed-node-title">403 / Timeout</div>
          <div class="ed-note">握り潰さず全停止もしない</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">構造化エラー</span>
          <div class="ed-node-title">status: "partial"</div>
          <div class="ed-note"><code>error_type</code> ＋ 部分結果</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">縮退して継続</span>
          <div class="ed-node-title">Coordinator 統合</div>
          <div class="ed-note">有効ソースで回答＋欠損を明示</div>
        </div>
      </div>
    </div>`,

  'd5-4-scratchpad-passes': `
    <div class="ed-diagram" role="img" aria-label="大規模リポジトリを狭い分割パスに分けて探索し、ヒット知見だけをScratchpadに統合する">
      <div class="ed-title"><span>大規模コードベース分割パス探索（Focused Passes）</span><span class="ed-subtitle">Grep/Glob → Scoped Pass → Scratchpad</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-flow-node--dark" style="flex:0.85;">
          <span class="ed-badge ed-badge--accent">起点</span>
          <div class="ed-node-title">Glob / Grep</div>
          <div class="ed-note">対象領域を絞り込み</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-layers" style="flex:1.45;">
          <div class="ed-card" style="padding:6px 8px;">
            <div class="ed-node-title">狭いパス 1：認証・権限</div>
            <div class="ed-note">対象モジュールのみ独立解析</div>
          </div>
          <div class="ed-card ed-card--warn" style="padding:6px 8px;">
            <div class="ed-node-title">狭いパス 2：決済・API</div>
            <div class="ed-note">対象モジュールのみ独立解析</div>
          </div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good" style="flex:0.85;">
          <span class="ed-badge ed-badge--good">統合</span>
          <div class="ed-node-title">Scratchpad</div>
          <div class="ed-note">重要ヒットのみ集約</div>
        </div>
      </div>
    </div>`,

  'd5-5-calibrated-threshold': `
    <div class="ed-diagram" role="img" aria-label="評価データセットで較正した閾値より下は人間確認、上は自動継続＋層化サンプリング監査">
      <div class="ed-title"><span>較正済み閾値による HITL 分岐</span><span class="ed-subtitle">Calibrated on Labeled Eval Set</span></div>
      <div style="padding-top:16px;">
        <div class="ed-meter">
          <span style="color:#9C2F27;">← 人間レビュー（HITL）</span>
          <span class="ed-meter-cut"></span>
          <span class="ed-meter-tag">較正済み閾値 τ</span>
          <span style="color:#285641;">自動承認 ＋ 層化サンプリング監査 →</span>
        </div>
      </div>
    </div>`,

  'd5-6-provenance-chain': `
    <div class="ed-diagram" role="img" aria-label="統合後も主張ごとに source_url、doc_id、retrieved_at を保持し、引用欠落を防ぐ">
      <div class="ed-title"><span>出典帰属（Provenance）の保持チェーン</span><span class="ed-subtitle">Preserve Citations Through Synthesis</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">抽出主張</span>
          <div class="ed-code"><span class="k">source_url</span>
<span class="k">doc_id</span>
<span class="k">retrieved_at</span></div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 統合後も保持</span>
          <div class="ed-code"><span class="k">claim</span> + <span class="v">3メタデータ</span>
矛盾時は両説＋日時併記</div>
        </div>
        <div class="ed-flow-node ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 罠：引用欠落</span>
          <div class="ed-note">統合時に出典を落とすと検証不能・矛盾の黙殺が起きる。</div>
        </div>
      </div>
    </div>`,

  'd6-scenarios-matrix': `
    <div class="ed-diagram" role="img" aria-label="6つの公式シナリオと中核アーキテクチャパターンの対応マップ">
      <div class="ed-title"><span>6公式シナリオ × 必出アーキテクチャ対応マップ</span><span class="ed-subtitle">4 of 6 Scenarios Selected on Exam</span></div>
      <div class="ed-matrix">
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Customer Support Agent</span><span class="ed-badge ed-badge--accent">S1</span></div>
          <div class="ed-scenario-pattern">PreToolUse 返金上限ガード ＋ Case Facts</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Code Gen (Claude Code)</span><span class="ed-badge ed-badge--good">S2</span></div>
          <div class="ed-scenario-pattern">階層型 CLAUDE.md ＋ Plan Mode / TDD</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Multi-Agent Research</span><span class="ed-badge ed-badge--accent">S3</span></div>
          <div class="ed-scenario-pattern">Hub-and-Spoke ＋ 出典帰属（Provenance）</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Developer Productivity</span><span class="ed-badge ed-badge--warn">S4</span></div>
          <div class="ed-scenario-pattern">分割パス探索 ＋ Scratchpad 集約</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Claude Code for CI/CD</span><span class="ed-badge ed-badge--good">S5</span></div>
          <div class="ed-scenario-pattern">非対話実行 (-p) ＋ 独立マルチパスレビュー</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>Structured Extraction</span><span class="ed-badge ed-badge--warn">S6</span></div>
          <div class="ed-scenario-pattern">Strict Schema / Nullable ＋ Batches API</div>
        </div>
      </div>
    </div>`
};
