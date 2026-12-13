/* ==========================================================================
   CCAP Book Content — Part 3 (Domains 5–7, Enterprise Scenarios, Flashcards & 21-Q Mock)
   Deep Enterprise Architecture Edition
   ========================================================================== */

window.BOOK_DATA.spreads.push(
  /* ======================================================================
     DOMAIN 5: Stakeholder Communication & Lifecycle Management (14%)
     ====================================================================== */
  {
    id: 'd5-lifecycle',
    group: 'Domain 5: Stakeholder & Lifecycle (14%)',
    title: '5.1〜5.4 ステークホルダー合意・5段階ライフサイクル・モデル移行・障害復旧',
    pages: [25, 26],
    chapterTag: 'Domain 5 / 14%',
    domainColor: 'var(--d5-color)',
    domainSoft: 'var(--d5-soft)',
    left: `
      <div class="chapter-kicker">Domain 5 — Stakeholder Communication &amp; Lifecycle (14%)</div>
      <h1 class="page-title">経営層との期待値調整と 5段階ライフサイクル運用</h1>
      <p class="page-lead">技術的に完璧なアーキテクチャでも、経営層や事業部門と<strong>「確率的システムの限界・ROI・運用体制」</strong>を合意できていなければプロジェクトは頓挫します。CCAP では上流合意からモデル世代交代・障害復旧までの一貫したライフサイクル統治力が問われます。</p>

      <h2 class="section-heading"><span class="task-badge">Task 5.1 &amp; 5.2</span> 5段階プロジェクトライフサイクルとゲート基準</h2>
      <div class="diagram-card diagram-card--media">
        <button type="button" class="diagram-img-wrap" aria-label="図5.1 を拡大表示">
          <img class="diagram-img" src="assets/diagrams/p5-1-ai-lifecycle.webp" alt="エンタープライズ AI 5段階ライフサイクル（Discovery → PoC & Eval → Shadow/Canary → Steady-State → Incident Ops & Eval Expansion）" loading="lazy">
          <span class="diagram-zoom-pill">🔍 拡大</span>
        </button>
        <div class="diagram-caption">図5.1: 一斉切替を避け、Shadow/Canary ゲートと Kill Switch を備えた段階的ライフサイクルで運用する。</div>
      </div>

      <h2 class="section-heading">Shadow 展開と Canary 展開の使い分け</h2>
      <ul>
        <li><strong>Shadow Mode（シャドー実行）</strong>：本番トラフィックの複製を裏側で新モデル／新プロンプトへ流し、顧客には既存結果を返しつつ、裏で品質・遅延・トークンコスト・エラー率を比較する。顧客影響ゼロで本番分布を検証できる。</li>
        <li><strong>Canary Rollout（カナリア展開）</strong>：Shadow で合格後、まず社内パイロットや 5% の限定トラフィックへ実適用し、異常検知アラートと即時切戻し（Feature Flag）を構えた状態で 25% → 100% へ拡大する。</li>
      </ul>
    `,
    right: `
      <h2 class="section-heading"><span class="task-badge">Task 5.3 &amp; 5.4</span> モデル廃止（Deprecation）・移行と障害復旧</h2>
      <div class="diagram-card diagram-card--media">
        <button type="button" class="diagram-img-wrap" aria-label="図5.2 を拡大表示">
          <img class="diagram-img" src="assets/diagrams/p5-2-model-migration.webp" alt="安全なモデル世代交代パイプライン（Snapshot ID固定 → オフライン評価・再調整 → Shadow Replay → Canary展開＆Kill Switch）" loading="lazy">
          <span class="diagram-zoom-pill">🔍 拡大</span>
        </button>
        <div class="diagram-caption">図5.2: 新モデルは無検証で差し替えず、プロンプト再チューニング・回帰評価・シャドーリプレイを経て移行する。</div>
      </div>

      <p>新世代モデルは総合性能が上がっていても、<strong>「より簡潔／冗長になる」「厳格な指示への反応が変わる」「ツール呼び出し頻度が変化する」</strong>といった挙動差が必ず生じます。そのため移行時は既存プロンプトの過度な回避策（古いモデル向けのハック）を棚卸し・再調整し、評価スコアカードで回帰がないことを確認します。</p>

      <table class="ref-table">
        <thead>
          <tr><th>経営層・事業部門からの典型的な質問</th><th>シニアアーキテクトの適切な回答・設計</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>「初日から 100% 自動化・ミス 0 にできるか？」</strong></td><td>確率的限界を透明に伝え、較正済み閾値による HITL 比率・コスト・誤答リスクの 3 者バランスで段階的 ROI 計画を合意する。</td></tr>
          <tr><td><strong>「なぜ PoC から本番化に時間がかかるのか？」</strong></td><td>評価セット・Pre-Retrieval ACL・監査ログ・即時切戻し機構が欠けた本番投入の業務リスクを定量換算して説明する。</td></tr>
          <tr><td><strong>「本番インシデント後の再発防止は？」</strong></td><td>まず Kill Switch で安定版へ即時ロールバックし、失敗入力をゴールデン評価セットへ永久追加（Eval Expansion）して CI で自動阻止する。</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <div class="callout-title">Exam Trap: 「上位モデルへのアップグレードならテスト不要」の罠</div>
        モデル世代交代はコードのメジャーバージョンアップと同じです。本番では必ず<strong>明示的スナップショット ID を固定</strong>し、ゴールデン評価セット＋本番シャドーリプレイを経てから段階切替します。
      </div>
    `
  },

  {
    id: 'd5-quiz',
    type: 'quiz',
    group: 'Domain 5: Stakeholder & Lifecycle (14%)',
    title: 'Domain 5 章末シナリオ演習（3問）',
    pages: [27, 28],
    chapterTag: 'D5 Practice',
    domainColor: 'var(--d5-color)',
    domainSoft: 'var(--d5-soft)',
    introTitle: 'Domain 5 実戦演習（Stakeholder & Lifecycle）',
    introLead: '経営層との合意形成、モデル非推奨・移行、AI インシデント対応の実戦判断を確認します。',
    quizzes: [
      {
        id: 'd5-q1',
        label: '問 5.1 [D5: モデル移行]',
        scenario: '本番稼働中の Claude モデルに6ヶ月後の廃止（Deprecation）通知が届いた。下流システムは厳密な JSON 出力とレイテンシ SLA（p95 &lt; 2.5秒）に依存している。',
        question: '最も安全なモデル移行手順はどれか？',
        options: [
          '廃止日の前夜にモデル ID を新世代へ一括置換する',
          '常に最新モデルを追従するエイリアスへ変更して今後の移行作業を不要にする',
          '新モデルの明示スナップショット ID に対してゴールデン評価セットと本番トラフィックのシャドーリプレイを実行し、プロンプト調整・コスト/遅延検証後にカナリア展開する',
          '新モデルは高性能なので既存テストを省略し、全顧客へ即時展開する'
        ],
        answer: 2,
        explanation: '世代交代では指示追従の癖・出力長・トークン単価・レイテンシが変動するため、スナップショット固定＋回帰評価＋本番分布でのシャドーリプレイ＋プロンプト微調整＋カナリア展開が必須です。エイリアス直結（選択肢B）は予期せぬ出力変化で本番を壊します。'
      },
      {
        id: 'd5-q2',
        label: '問 5.2 [D5: ステークホルダー合意]',
        scenario: '事業部長から「AI 審査エージェントを導入して、人間審査員を初日からゼロにし、かつ誤審査も 0% にしてほしい」という要望が出た。',
        question: 'アーキテクトとして取るべき最も適切な対応はどれか？',
        options: [
          '要望通り初日から全件自動承認でリリースし、問題が起きたら後で直す',
          'LLM の確率的特性を説明し、評価データに基づく較正済み閾値で高確信度のみ自動化・境界案件は人間審査とする段階的 ROI 計画を提案して合意する',
          'AI では不可能なのでプロジェクトの中止を一方的に通告する',
          'モデルに「絶対に誤審査するな」とプロンプト追加して 0% を約束する'
        ],
        answer: 1,
        explanation: '非現実的な 0% ミス約束は導入後の信頼失墜につながります。確率的制約を透明に説明し、較正済み閾値＋HITL＋段階拡大で安全に ROI を積み上げる現実的な合意形成がシニアアーキテクトの責務です。'
      },
      {
        id: 'd5-q3',
        label: '問 5.3 [D5: インシデント復旧]',
        scenario: 'プロンプト更新をデプロイした2時間後、特定カテゴリの顧客に対して誤った解約案内が出力されるインシデントが発生した。',
        question: '初動対応と再発防止の正しい組み合わせはどれか？',
        options: [
          '本番プロンプトに直接パッチを当て続け、顧客からの報告が止まるまで様子を見る',
          'バージョン管理された直前の安定プロンプトへ即時ロールバック（Kill Switch）し、失敗ケースをゴールデン評価セットへ追加して CI ゲートを通過させてから再デプロイする',
          '原因調査が終わるまでログを削除して証拠を整理する',
          'モデルの temperature を下げてそのまま稼働を続ける'
        ],
        answer: 1,
        explanation: 'まず安定版へ即時ロールバック（Kill Switch）して顧客被害を止め、その上でインシデント再現入力をゴールデン評価セットへ永久追加（Eval Expansion）して CI で再発を機械的に防止します。'
      }
    ]
  },

  /* ======================================================================
     DOMAIN 6: Claude Models, Prompting & Context Engineering (13%)
     ====================================================================== */
  {
    id: 'd6-context',
    group: 'Domain 6: Models, Prompting & Context (13%)',
    title: '6.1〜6.4 モデル階層・モジュラープロンプト・コンテキスト予算＆Caching',
    pages: [29, 30],
    chapterTag: 'Domain 6 / 13%',
    domainColor: 'var(--d6-color)',
    domainSoft: 'var(--d6-soft)',
    left: `
      <div class="chapter-kicker">Domain 6 — Claude Models, Prompting &amp; Context Engineering (13%)</div>
      <h1 class="page-title">コンテキスト工学と Prompt Caching の極意</h1>
      <p class="page-lead">大きなコンテキストウィンドウがあっても、無関係なログや古い履歴を積むほど注意力が分散し推論精度が低下する <strong>Context Rot（コンテキスト劣化）</strong> が起きます。「何を入れ、何を削り、どこをキャッシュするか」を工学的に設計します。</p>

      <h2 class="section-heading"><span class="task-badge">Task 6.1 &amp; 6.2</span> モデル階層と Extended Thinking の使い分け</h2>
      <table class="ref-table">
        <thead>
          <tr><th>モデル階層</th><th>適するエンタープライズ用途と設計判断</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Claude Haiku</strong></td><td>高速ルーティング、意図分類、入力ガードレール検査、定型大量抽出（低遅延・最小コスト）。</td></tr>
          <tr><td><strong>Claude Sonnet</strong></td><td>本番エージェントの主力、コード生成・レビュー、RAG 回答統合（知能・速度・コストの最適バランス）。</td></tr>
          <tr><td><strong>Claude Opus</strong></td><td>高難度アーキテクチャ設計、複雑な法務・財務推論、難問エスカレーション先の最終判断。</td></tr>
          <tr><td><strong>Extended Thinking</strong></td><td>多段の論理検証・数学・難解バグ解析に有効。必ず <code>budget_tokens</code> で上限を設け、単純分類には使わない。</td></tr>
        </tbody>
      </table>

      <h2 class="section-heading"><span class="task-badge">Task 6.3</span> コンテキスト予算管理とコンパクション戦略</h2>
      <ul>
        <li><strong>Tool Output Pruning（ツール出力の刈り込み）</strong>：外部 API が返す 50KB の JSON をそのまま履歴へ積まず、ツール層で必要な 5 フィールドだけ抽出して返却する。</li>
        <li><strong>計画的コンパクション（Compaction）</strong>：コンテキスト使用率が閾値（例：60〜70%）に達したら、<strong>Case Facts（顧客ID・確定金額・制約条件・未解決課題）</strong>を構造化ブロックとして先頭/末尾に固定したまま、古い中間やり取りを要約圧縮する。</li>
        <li><strong>Progressive Disclosure（段階的開示）</strong>：すべての手順書を常時プロンプトへ貼らず、<code>Skills</code> やファイル参照で「必要な時だけ読む」設計にして初期トークンを最小化する。</li>
      </ul>
    `,
    right: `
      <h2 class="section-heading"><span class="task-badge">Task 6.4</span> Prompt Caching のプレフィックス安定レイアウト</h2>
      <div class="diagram-card diagram-card--media">
        <button type="button" class="diagram-img-wrap" aria-label="図6.1 を拡大表示">
          <img class="diagram-img" src="assets/diagrams/p6-1-prompt-caching.webp" alt="Prompt Caching プレフィックス安定レイアウト（静的 Tools・System/Knowledge を先頭固定し cache_control 境界の後ろへ動的コンテキストを配置）" loading="lazy">
          <span class="diagram-zoom-pill">🔍 拡大</span>
        </button>
        <div class="diagram-caption">図6.1: 1文字でも先頭側が変わると以降のキャッシュが全無効化されるため、動的要素は必ず末尾へ隔離する。</div>
      </div>

      <div class="code-block">
        <div class="code-header"><span>typescript — prompt_caching_layout.ts</span><button type="button" class="code-copy-btn">コピー</button></div>
        <pre><code>const res = await anthropic.messages.create({
  model: 'claude-sonnet-4-5-20250929',
  tools: STATIC_SORTED_TOOLS, // 順序を毎回固定
  system: [
    { type: 'text', text: CORE_POLICY_AND_RUBRIC },
    {
      type: 'text',
      text: STATIC_KNOWLEDGE_BASE,
      cache_control: { type: 'ephemeral' } // ← ここまでをキャッシュ固定
    }
  ],
  messages: [
    // 動的情報（時刻・ユーザーID・RAG結果）は必ずキャッシュ境界より後ろへ
    { role: 'user', content: \`[Now: \${nowIso}] [User: \${uid}]\\n\${question}\` }
  ]
});</code></pre>
      </div>

      <div class="callout">
        <div class="callout-title">Exam Trap: ツール定義の動的並び替えによるキャッシュ破壊</div>
        キャッシュは<strong>先頭からのバイト完全一致（プレフィックス一致）</strong>で判定されます。リクエストごとにツール配列の順序が変わったり、ユーザー固有変数をシステムプロンプト先頭へ差し込むとキャッシュヒット率が 0% に落ちます。キャッシュ境界より上は完全に不変・決定論的に保ちます。
      </div>
    `
  },

  /* ======================================================================
     DOMAIN 7: Developer Productivity & Operational Enablement (7%)
     ====================================================================== */
  {
    id: 'd7-enablement',
    group: 'Domain 7: Developer Enablement (7%)',
    title: '7.1〜7.4 組織規模 Claude Code・Managed Settings・社内プラグイン',
    pages: [31, 32],
    chapterTag: 'Domain 7 / 7%',
    domainColor: 'var(--d7-color)',
    domainSoft: 'var(--d7-soft)',
    left: `
      <div class="chapter-kicker">Domain 7 — Developer Productivity &amp; Operational Enablement (7%)</div>
      <h1 class="page-title">組織規模の Claude Code 統制と社内プラグイン展開</h1>
      <p class="page-lead">数百〜数千人の開発組織で Claude Code を安全にスケールさせる鍵は、<strong>「セキュリティ境界は Managed Settings で強制し、開発者の生産性資産は社内プラグインで気持ちよく提供する」</strong>というアメとムチの設計です。</p>

      <h2 class="section-heading"><span class="task-badge">Task 7.1〜7.4</span> エンタープライズ統制の4本柱</h2>
      <div class="diagram-card diagram-card--media">
        <button type="button" class="diagram-img-wrap" aria-label="図7.1 を拡大表示">
          <img class="diagram-img" src="assets/diagrams/p7-1-enterprise-enablement.webp" alt="組織規模 Claude Code ガバナンス構成（Managed Settings による中央強制ポリシー、社内プラグインマーケットプレイス、サンドボックス、効果測定 Telemetry）" loading="lazy">
          <span class="diagram-zoom-pill">🔍 拡大</span>
        </button>
        <div class="diagram-caption">図7.1: 統制（Managed Settings）と利便性（社内プラグイン）を両立することでシャドー AI を防ぐ。</div>
      </div>

      <h2 class="section-heading">設定優先順位の理解（なぜ Managed が勝つのか）</h2>
      <p>Claude Code の設定は階層マージされますが、<strong>組織配布の Managed Settings は最上位の強制レイヤー</strong>として機能します。開発者がローカルの <code>.claude/settings.local.json</code> で許可を広げようとしても、Managed 側の <code>deny</code> ルールや <code>allowedMcpServers</code> は上書きできません。</p>
    `,
    right: `
      <h2 class="section-heading">実践設定: Managed Settings（組織強制ベースライン）</h2>
      <div class="code-block">
        <div class="code-header"><span>json — managed-settings.json（MDM 配布・上書き不可）</span><button type="button" class="code-copy-btn">コピー</button></div>
        <pre><code>{
  "permissions": {
    "deny": [
      "Bash(rm -rf *)",
      "Bash(curl * | sh)",
      "Read(.env*)",
      "Read(**/*secret*)"
    ]
  },
  "allowedMcpServers": [
    "internal-github-mcp",
    "internal-docs-mcp"
  ],
  "disableBypassPermissionsMode": "disable"
}</code></pre>
      </div>

      <h2 class="section-heading">無人 CI/CD ヘッドレス実行の安全ガードレール</h2>
      <table class="ref-table">
        <thead>
          <tr><th>リスク</th><th>CI/CD で必須の統制設定</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>権限逸脱・破壊操作</strong></td><td><code>--allowedTools "Read,Grep,Glob"</code> 等で最小権限に固定し、無隔離環境で <code>--dangerously-skip-permissions</code> を使わない。</td></tr>
          <tr><td><strong>無限探索・コスト暴走</strong></td><td><code>--max-turns</code>（最大ターン数）・ジョブタイムアウト・対象 PR の <code>git diff</code> のみ渡す入力スコープ制限。</td></tr>
          <tr><td><strong>資産の陳腐化・属人化</strong></td><td>共通プロンプトや Hooks を各リポジトリへコピペせず、社内プラグインのセマンティックバージョニングで配信。</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <div class="callout-title">Exam Trap: ローカル設定ファイルでのセキュリティ統制</div>
        <code>.claude/settings.local.json</code> や <code>~/.claude/</code> は開発者本人が書き換え可能なため、企業セキュリティポリシーの強制には使えません。組織全体の禁止ルール・許可 MCP 制限・権限バイパス無効化には必ず <strong>Managed Settings</strong> を選びます。
      </div>
    `
  },

  {
    id: 'd67-quiz',
    type: 'quiz',
    group: 'Domain 6 & 7 演習',
    title: 'Domain 6 & 7 章末シナリオ演習（4問）',
    pages: [33, 34],
    chapterTag: 'D6/D7 Practice',
    domainColor: 'var(--d6-color)',
    domainSoft: 'var(--d6-soft)',
    introTitle: 'Domain 6 & 7 実戦演習（Context Engineering & Enablement）',
    introLead: 'モデル階層、Prompt Caching のプレフィックス安定性、Managed Settings、社内プラグイン展開の判断力を確認します。',
    quizzes: [
      {
        id: 'd6-q1',
        label: '問 6.1 [D6: Prompt Caching]',
        scenario: '20,000 トークンの共通設計規約を毎回渡す社内エージェントで Prompt Caching を有効化したが、キャッシュヒット率がほぼ 0% のままだった。実装を見ると、各リクエストでユーザー名と現在時刻をシステムプロンプトの1行目に挿入していた。',
        question: 'キャッシュヒット率を劇的に改善する正しい修正はどれか？',
        options: [
          'cache_control マーカーを毎行に 10 個ずつ追加する',
          '不変のツール定義と共通設計規約を先頭に固定してキャッシュブレークポイントを置き、ユーザー名・現在時刻などの動的要素はキャッシュ境界より後ろ（末尾の user メッセージ側）へ移す',
          '共通設計規約を毎回ランダムにシャッフルして鮮度を上げる',
          'モデルの temperature を 0 に設定する'
        ],
        answer: 1,
        explanation: 'Prompt Caching は先頭からのバイト完全一致（プレフィックス一致）でヒットします。先頭行に毎リクエスト変わる時刻やユーザー名があると以降のキャッシュが全無効化されるため、不変プレフィックスを先頭固定し動的要素を末尾へ隔離します。'
      },
      {
        id: 'd6-q2',
        label: '問 6.2 [D6: Context Rot 対策]',
        scenario: '長時間稼働する調査エージェントが 30 ターンを超えたあたりから、初期に確定した顧客要件を見落としたり、巨大 API レスポンスのノイズに引っ張られて誤回答が増えている。',
        question: '最も効果的なコンテキスト工学上の対策はどれか？',
        options: [
          'さらに巨大なコンテキスト上限のモデルへ切り替え、全生ログをそのまま積み続ける',
          'ツール出力の不要フィールドを刈り込み（Pruning）、不変の Case Facts を構造化保持したうえで古いターンを計画的にコンパクションする',
          'すべてのツール呼び出し結果を 100 文字で強制的に切り捨てる',
          '毎ターン履歴を全消去して 0 からやり直す'
        ],
        answer: 1,
        explanation: 'Context Rot はウィンドウ上限に達する前でもノイズ蓄積で起きます。ツール出力の刈り込み＋不変事実（Case Facts）の構造化保持＋計画的コンパクションが最も精度とコストを両立できます。'
      },
      {
        id: 'd7-q1',
        label: '問 7.1 [D7: Managed Settings]',
        scenario: '800 名の開発者が使う Claude Code において、セキュリティ部門から「.env の読み取り禁止と、審査済み社内 MCP サーバー以外の接続禁止を、開発者がローカルで解除できない形で全端末へ強制したい」という要件が出た。',
        question: '要件を満たす正しい統制メカニズムはどれか？',
        options: [
          '全開発者に口頭で .claude/settings.local.json へ拒否ルールを書くよう依頼する',
          '組織管理の Managed Settings（managed-settings.json）を MDM 等で全端末へ配布し、deny ルール・許可 MCP リスト・bypass 無効化を強制適用する',
          'README.md に「機密ファイルを読まないでください」と注意書きを載せる',
          'Claude Code の利用を全面禁止する'
        ],
        answer: 1,
        explanation: 'ローカル設定ファイルは開発者が自由に編集できるため強制統制になりません。企業ポリシーの強制には MDM 等で配布する上書き不可の Managed Settings が標準解です。'
      },
      {
        id: 'd7-q2',
        label: '問 7.2 [D7: 社内プラグイン展開]',
        scenario: '社内 40 個のマイクロサービスリポジトリに、共通のセキュリティ監査 Skill・PR レビューコマンド・社内 MCP 設定を横展開し、今後のルール改定も一括配信したい。',
        question: '最も保守性・ガバナンスに優れた配布方法はどれか？',
        options: [
          '40 個すべてのリポジトリに Markdown ファイルを手動コピー＆ペーストする',
          'Skills・Commands・Hooks・MCP 設定を社内プラグインとしてパッケージ化し、審査済みプライベートマーケットプレイス経由でバージョン管理・配布する',
          'Slack のピン留めメッセージにプロンプトを貼り付け、毎回コピペさせる',
          '各開発者が独自にプロンプトを書き直す自由運用にする'
        ],
        answer: 1,
        explanation: '複数リポジトリへ横断配布する資産は、プラグインとしてパッケージ化し審査済みプライベートマーケットプレイス経由でバージョン管理・一括配布するのが CCAP の推奨パターンです。'
      }
    ]
  },

  /* ======================================================================
     Enterprise Scenarios Cross-Domain Strategy Matrix
     ====================================================================== */
  {
    id: 'scenarios-matrix',
    group: '直前総仕上げ',
    title: '6つのエンタープライズ本番シナリオ総整理',
    pages: [35, 36],
    chapterTag: '6 Scenarios',
    domainColor: 'var(--accent-deep)',
    domainSoft: 'var(--accent-soft)',
    left: `
      <div class="chapter-kicker">Exam Strategy — 6 Enterprise Architecture Scenarios</div>
      <h1 class="page-title">6つのエンタープライズ本番シナリオ横断攻略</h1>
      <p class="page-lead">CCAP 本試験の難問は単一ドメインではなく、<strong>「RAG × ACL × コスト × ガバナンス × ライフサイクル」</strong>が複合した企業シナリオとして出題されます。6大パターンの必須構成を一気に整理しましょう。</p>

      <div class="diagram-card diagram-card--media">
        <button type="button" class="diagram-img-wrap" aria-label="図8 を拡大表示">
          <img class="diagram-img" src="assets/diagrams/p8-1-enterprise-scenarios.webp" alt="6大エンタープライズ本番シナリオ（E1〜E6）と必須アーキテクチャ構成の横断マップ" loading="lazy">
          <span class="diagram-zoom-pill">🔍 拡大</span>
        </button>
        <div class="diagram-caption">図8: 本試験では問題文の制約条件（規制・SLA・規模・予算）から該当シナリオと必須構成を瞬時に引き出す。</div>
      </div>
    `,
    right: `
      <h2 class="section-heading">本試験で迷ったときの 5 つの判断基準（Decision Heuristics）</h2>
      <ol>
        <li><strong>Simplicity First（最小複雑性）</strong>：固定手順なら自律マルチエージェントより決定論的ワークフローを選ぶ。</li>
        <li><strong>Deterministic Boundary（決定論的境界）</strong>：ACL・金額上限・PII遮断・冪等性・組織禁止ルールはプロンプトではなくコード／検索エンジン／Managed Settings で強制する。</li>
        <li><strong>Measure Before Tuning（計測が先）</strong>：RAG 劣化は検索（Recall）と生成（Faithfulness）を切り分け、モデル変更やコスト削減は必ずゴールデン評価セットで検証する。</li>
        <li><strong>Zero-Downtime &amp; Rollback（段階展開と切戻し）</strong>：本番リリースやモデル移行は一斉切替せず、Snapshot 固定 → Shadow → Canary → Kill Switch を揃える。</li>
        <li><strong>Transparent Trade-offs（透明な合意）</strong>：経営層へ「ミス0%・コスト無限」を約束せず、確率的 SLA・HITL 比率・ユニットエコノミクスで合意する。</li>
      </ol>

      <div class="callout">
        <div class="callout-title">CCAP 選択肢の「即切りできるNGワード」</div>
        「プロンプトで強調して防ぐ」「<code>latest</code> エイリアスで自動追従」「全件を無検証で最小／最大モデルへ統一」「管理者 API キーを全社員で共有」「ローカル設定で企業セキュリティを統制」「テストを省略して全顧客へ一斉切替」——これらは CCAP 本試験の典型的な誤答トラップです。
      </div>
    `
  },

  /* ======================================================================
     Exam Trap 3D Flashcards (28 Cards covering all 7 Domains)
     ====================================================================== */
  {
    id: 'flashcards',
    type: 'flashcards',
    group: '直前総仕上げ',
    title: 'Exam Trap 一問一答フラッシュカード（28枚）',
    pages: [37, 38],
    chapterTag: 'Flashcards'
  },

  /* ======================================================================
     Final Mock Exam (21 Questions proportional to 7-domain CCAR-P weights)
     D1(19%):4, D2(17%):4, D3(16%):3, D4(14%):3, D5(14%):3, D6(13%):2, D7(7%):2
     ====================================================================== */
  {
    id: 'mock-exam',
    type: 'quiz',
    isMockExam: true,
    group: '直前総仕上げ',
    title: 'CCAP 巻末総合模擬試験（21問・本番タイマー対応）',
    pages: [39, 40],
    chapterTag: 'Mock Exam',
    domainColor: 'var(--accent-deep)',
    domainSoft: 'var(--accent-soft)',
    introTitle: 'CCAP 巻末総合模擬試験（全21問）',
    introLead: '公式7ドメイン配点比率（D1:19% / D2:17% / D3:16% / D4:14% / D5:14% / D6:13% / D7:7%）に沿った本番形式の総合模擬試験です。合格ライン目安は 72%（16/21問以上）。',
    quizzes: [
      {
        id: 'mock-q1',
        label: '模擬 01 [D1: Integration]',
        scenario: '社内規程 RAG で PDF 内の複数ページにまたがる料金表が固定 500 文字で分断され、表の見出し行と数値行がバラバラになって誤回答が多発している。',
        question: '最も効果的なチャンキング改善はどれか？',
        options: [
          'チャンクサイズを 100 文字に細分化する',
          '見出し・表構造を保持する構造認識チャンキング＋Contextual Retrieval で各チャンクに親見出し・文書文脈を付与する',
          '表データをすべて削除して本文だけ索引化する',
          'ランダムに 20 チャンク抽出してモデルに推測させる'
        ],
        answer: 1,
        explanation: '表や条文を固定文字数で切ると列見出しや対象製品名が失われます。構造認識チャンキング＋Contextual Retrieval で親見出し・文書全体の文脈をチャンクへ付与して索引化するのが王道です。'
      },
      {
        id: 'mock-q2',
        label: '模擬 02 [D1: Integration]',
        scenario: '複数の顧客企業（マルチテナント）が同一 SaaS 上で Claude RAG を利用する。テナント A のデータがテナント B の検索結果へ絶対に混入してはならない。',
        question: '最も安全な分離設計はどれか？',
        options: [
          'プロンプトに「他社の情報は見せないで」と書く',
          'アプリ層ミドルウェアで認証トークンから tenant_id を解決し、検索エンジン実行前（Pre-Retrieval）に必須フィルタまたはテナント別インデックスを強制適用する',
          'モデル出力後に正規表現で他社名を置換する',
          '検索件数を Top-1 に制限する'
        ],
        answer: 1,
        explanation: 'マルチテナント分離は LLM の判断に委ねず、認証由来 tenant_id による Pre-Retrieval フィルタまたはインデックス物理分離で検索エンジン層に決定論的強制します。'
      },
      {
        id: 'mock-q3',
        label: '模擬 03 [D1: Integration]',
        scenario: '財務分析エージェントが 10 万行の CSV から複雑な統計集計と外れ値検出を行う必要がある。LLM に直接数値を計算させたところ集計ミスが頻発した。',
        question: '適切なネイティブツール統合はどれか？',
        options: [
          'プロンプトに「電卓のように正確に計算せよ」と追記する',
          '隔離サンドボックスの Code Execution ツールを統合し、Python コードで決定論的に集計・検算させる',
          '10 万行すべてを Markdown 表に変換してプロンプトへ貼る',
          'Computer Use で表計算ソフトを手動操作させる'
        ],
        answer: 1,
        explanation: '大量数値集計は LLM のトークン予測による暗算ではなく、サンドボックス化された Code Execution ツールで Python により決定論的に計算・検算させるのが正解です。'
      },
      {
        id: 'mock-q4',
        label: '模擬 04 [D1: Integration]',
        scenario: 'GCP を標準クラウドとする企業が、BigQuery との低遅延連携・VPC Service Controls・EU データレジデンシ要件のもとで Claude を本番導入したい。',
        question: '最も要件に適合する展開先はどれか？',
        options: [
          'Google Cloud Vertex AI 上の Claude（VPC-SC・IAM・EU リージョンエンドポイント構成）',
          '個人クレジットカード登録の Anthropic Direct API',
          '外部パブリックプロキシ経由の匿名エンドポイント',
          '開発者ノート PC 上のローカル実行'
        ],
        answer: 0,
        explanation: 'GCP 既存の VPC Service Controls・IAM・BigQuery 連携・EU データ所在地要件をそのまま満たせる Google Cloud Vertex AI が最適です。'
      },
      {
        id: 'mock-q5',
        label: '模擬 05 [D2: Solution Design]',
        scenario: '契約書 PDF から 12 項目を抽出し、自社基準テーブルと照合してリスクスコアを算出するシステムを設計する。処理手順は毎回同一である。',
        question: '最も保守性・再現性が高い設計はどれか？',
        options: [
          '5 つの自律エージェントが自由に議論してリスクスコアを決めるメッシュ構成',
          '構造化抽出（Strict Schema/Nullable）→ 決定論的ルールエンジンでの照合・採点 → 根拠要約の固定ワークフロー',
          'プロンプト1本で抽出と採点とメール送信をすべて自律実行させる',
          '毎回人間がチャットで対話しながら手作業で抽出する'
        ],
        answer: 1,
        explanation: '固定手順の抽出＋ルール照合は、LLM の強み（非構造文書からの構造化抽出）と決定論的コード（再現性の高いスコア算出）を組み合わせたワークフローが最善です。'
      },
      {
        id: 'mock-q6',
        label: '模擬 06 [D2: Solution Design]',
        scenario: '顧客サポート Web チャットで初回応答（TTFT）を 1.5 秒以内に抑えたいが、現在は回答全文が生成し終わるまで画面が真っ白で平均 8 秒待たされている。',
        question: 'ユーザー体感レイテンシを最も効果的に改善する施策はどれか？',
        options: [
          'Message Batches API に切り替える',
          'Streaming（SSE）を有効化し、Prompt Caching と適切なモデル階層（Haiku/Sonnet）で TTFT を短縮する',
          'Extended Thinking の予算を 32,000 トークンに増やす',
          '回答文字数を強制的に 20 文字以内にする'
        ],
        answer: 1,
        explanation: 'リアルタイム対話の体感速度には Streaming（トークン逐次表示）＋Prompt Caching（前処理短縮）＋適切なモデル選定が最も効果的です。Batches API は非同期 24h SLA のため対話画面には使えません。'
      },
      {
        id: 'mock-q7',
        label: '模擬 07 [D2: Solution Design]',
        scenario: '多段ワークフローの第 3 ステージ（外部 CRM 更新）で一時障害が起きた際、最初からやり直すと第 1・2 ステージの推論コストが無駄になり、さらに二重登録の恐れがある。',
        question: '信頼性を高める設計パターンはどれか？',
        options: [
          '全ステージを単一プロンプトに統合してやり直しやすくする',
          '各ステージ出力を永続チェックポイント保存し、外部更新に冪等キーを付与して失敗ステージのみ安全に再実行する',
          'CRM 更新エラーは無視して完了扱いにする',
          'リトライ機能を一切実装しない'
        ],
        answer: 1,
        explanation: 'ステージ単位のチェックポイント永続化＋決定論的冪等キーにより、前段の推論コスト浪費と外部 CRM への二重登録の両方を防ぎながら安全に再開できます。'
      },
      {
        id: 'mock-q8',
        label: '模擬 08 [D2: Solution Design]',
        scenario: 'ミッションクリティカルな業務システムで、単一リージョンの API 障害やスロットリング時でも業務停止（ダウンタイム）を避ける必要がある。',
        question: '適切な高可用性設計はどれか？',
        options: [
          '単一リージョンで 100 回即時リトライする',
          'モデル呼び出しを抽象化層でラップし、ジッター付き指数バックオフ＋サーキットブレーカー＋クロスリージョン／予備プロバイダへの自動フェイルオーバーと縮退経路を備える',
          '障害時はユーザーに生スタックトレースを表示する',
          '全リクエストを 24 時間遅延キューに滞留させる'
        ],
        answer: 1,
        explanation: 'プロバイダ抽象化・ジッター付き指数バックオフ・サーキットブレーカー・クロスリージョンフェイルオーバー・縮退運転の組み合わせが本番高可用性の標準構成です。'
      },
      {
        id: 'mock-q9',
        label: '模擬 09 [D3: Eval & Optimization]',
        scenario: '新しいプロンプト案をリリースする前に品質を検証したい。JSON フォーマット準拠・金額計算の一致・顧客向けトーンの丁寧さの 3 点を評価する必要がある。',
        question: '最も効率的かつ正確な評価設計はどれか？',
        options: [
          '3 点すべてを LLM-as-a-Judge に任せる',
          'JSON 準拠と金額一致は決定論的 Code Grader で 100% 検証し、トーン評価のみルーブリック付き＋人間較正済みの LLM-as-a-Judge を使う',
          '開発者が 3 件だけ目視して問題なければリリースする',
          '3 点すべてを毎回全件人間が手動採点する'
        ],
        answer: 1,
        explanation: '決定論的に検証できる項目（スキーマ・計算）は高速・無料・100%正確な Code Grader に任せ、主観・文体品質のみ較正済み LLM-as-a-Judge に分担するのが最適です。'
      },
      {
        id: 'mock-q10',
        label: '模擬 10 [D3: Eval & Optimization]',
        scenario: '夜間バッチで毎日 8 万件の口コミを感情分類・要約している。処理は翌朝 8 時までに終わればよく、現在の API コストを半減させたい。',
        question: '最も確実なコスト削減策はどれか？',
        options: [
          'Message Batches API（50% コスト削減）へ移行し、評価検証のうえ分類・要約タスクに適した軽量モデル（Haiku）＋Prompt Caching を組み合わせる',
          '口コミ件数を無断で半分に間引く',
          '同期 API の並列スレッド数を 10 倍に増やす',
          'Extended Thinking を全件有効化する'
        ],
        answer: 0,
        explanation: '翌朝完了でよい非リアルタイム大量処理には Message Batches API（50% 割引）＋評価検証済みの軽量モデル選定が最も確実です。'
      },
      {
        id: 'mock-q11',
        label: '模擬 11 [D3: Eval & Optimization]',
        scenario: '本番導入から 3 ヶ月後、ユーザーからの低評価が徐々に増えているが、モデルもプロンプトも一切変更していない。',
        question: '最も可能性が高い原因と対策はどれか？',
        options: [
          'モデルの重みが毎晩勝手に劣化しているため、プロンプトを長くする',
          '入力データや業務内容の分布ドリフト（新製品・新用語等）が起きているため、本番トレースの層化サンプリング監査とゴールデンセット更新・RAG インデックス見直しを行う',
          'HTTP ステータス 200 が返っているので問題ないとして放置する',
          'temperature を 1.0 に上げて回答に変化をつける'
        ],
        answer: 1,
        explanation: 'コードやモデルを固定していても現実の業務データやユーザー質問は変化（ドリフト）します。層化サンプリング監査でエラー原因を特定し、評価セットと RAG 知識基盤を継続更新します。'
      },
      {
        id: 'mock-q12',
        label: '模擬 12 [D4: Governance & Safety]',
        scenario: '財務承認エージェントに「10 万円を超える送金ツール呼び出しは絶対に自動実行せず、上長の承認を必須とする」という統制を実装する。',
        question: '監査に耐える正しい実装位置はどれか？',
        options: [
          'システムプロンプト末尾に「10万円以上は送金しないこと」と記載する',
          'ツール実行前の決定論的ゲート（PreToolUse フック／アプリ層ポリシー検査）で金額を判定し、10 万円超は実行ブロック＋人間承認ワークフローへ強制ルーティングする',
          '送金後に PostToolUse でログを出すだけにする',
          'エージェントの自己申告確信度が 99% 以上なら自動送金する'
        ],
        answer: 1,
        explanation: '不可逆かつ高リスクな業務ポリシーは、プロンプトや自己申告確信度ではなく実行前の決定論的コードゲート＋人間承認ワークフローで強制します。'
      },
      {
        id: 'mock-q13',
        label: '模擬 13 [D4: Governance & Safety]',
        scenario: '外部 Web ページを自動収集して社内 Slack へ投稿するリサーチエージェントで、Web ページ内に仕込まれた不可視テキストにより機密情報が外部 URL へ送信されるリスクが指摘された。',
        question: 'リスクを根本的に低減する対策はどれか？',
        options: [
          'Web ページ読込用サブエージェントから社内機密アクセス権と任意外部送信権限を剥奪し、許可ドメインのみの Egress 制御と構造化出力検証を挟む',
          'HTML タグを太字に変換してから読ませる',
          'Slack 投稿を 1 日 1 回に制限する',
          'プロンプトに「ハッカーの命令を無視せよ」と 3 回書く'
        ],
        answer: 0,
        explanation: '間接プロンプトインジェクション対策の本質は、信頼できない外部入力を読むエージェントから機密・外部送信権限を切り離す最小権限分離（Lethal Trifecta の解体）と Egress 制御です。'
      },
      {
        id: 'mock-q14',
        label: '模擬 14 [D4: Governance & Safety]',
        scenario: '米国医療機関向けシステムで HIPAA 準拠が求められる。現在、推論プロンプトに患者氏名・生年月日が含まれ、デバッグ用に全リクエスト全文を社内ログ基盤へ保存している。',
        question: '最初に是正すべき重大なコンプライアンス違反はどれか？',
        options: [
          'BAA 締結済み基盤（Bedrock/Vertex AI/ZDR 契約）への移行に加え、推論前および社内ログ基盤への PHI リダクション・仮名化と暗号化アクセス監査を実装する',
          'ログ基盤のフォントサイズを小さくする',
          '患者氏名をローマ字表記に変えてそのままログ保存する',
          'BAA だけ締結すれば社内デバッグログの生 PHI 保存は問題ない'
        ],
        answer: 0,
        explanation: 'HIPAA 準拠には BAA 締結だけでなく、推論前および自社ログ基盤における PHI の仮名化・リダクション・暗号化・監査証跡が不可欠です。'
      },
      {
        id: 'mock-q15',
        label: '模擬 15 [D5: Lifecycle]',
        scenario: '新しい社内問い合わせエージェントの PoC がゴールデンセットで目標スコアを達成した。来週から全社員 10,000 人へ展開する計画を立てている。',
        question: '本番展開（Rollout）として最もリスクが低い進め方はどれか？',
        options: [
          '月曜朝 9 時に全社員 10,000 人へ一斉開放する',
          'まず Shadow 実行で既存対応と比較し、次にパイロット部門（5%）への Canary 展開で品質・遅延・コストを監視しながら段階拡大し、即時ロールバック手順を用意する',
          'テスト環境のまま本番 URL を張り替える',
          '監視ダッシュボードは全社展開の 1 ヶ月後に作る'
        ],
        answer: 1,
        explanation: 'Shadow 実行 → パイロット Canary 展開 → 段階拡大＋監視＋即時ロールバック（Kill Switch）がエンタープライズ本番展開の鉄則です。'
      },
      {
        id: 'mock-q16',
        label: '模擬 16 [D5: Lifecycle]',
        scenario: 'CFO から「この AI プロジェクトの ROI と運用コスト上限をどう保証するのか」と質問された。',
        question: 'アーキテクトとして最も説得力のある回答・設計はどれか？',
        options: [
          'トークン課金は予測不能なので予算上限は設定できないと答える',
          '1 タスクあたり単価・Prompt Caching／モデル階層によるコスト試算・ワークスペース別レート/予算ガードレール・業務時間削減 KPI をセットで提示する',
          '最も安価なモデルだけを無条件に選べば品質も変わらないと約束する',
          '初年度コストだけ低く見せ、運用監視費は計上しない'
        ],
        answer: 1,
        explanation: 'ユニットエコノミクス（1タスク単価）、予算・レートガードレール、品質と連動した業務 KPI を透明に提示し、継続監視体制とセットで合意するのがシニアアーキテクトの責務です。'
      },
      {
        id: 'mock-q17',
        label: '模擬 17 [D5: Lifecycle]',
        scenario: '本番エージェントがまれに不適切な表現を出力する障害が発生し、安定版へロールバックした。',
        question: '同じ障害の再発を構造的に防ぐために必ず実施すべきことはどれか？',
        options: [
          '担当者に口頭注意して終了する',
          'インシデントを再現する入力・期待挙動をゴールデン評価セットと CI テストへ永久追加し、修正版が全回帰テストを通過することを確認する',
          '同じプロンプトをもう一度デプロイして再現するか運試しする',
          '監視アラートの閾値を緩めて通知が来ないようにする'
        ],
        answer: 1,
        explanation: '本番インシデントは最良の評価資産です。再現入力と期待挙動をゴールデン評価セットへ永久追加（Eval Expansion）し、CI で再発を自動阻止します。'
      },
      {
        id: 'mock-q18',
        label: '模擬 18 [D6: Models & Context]',
        scenario: '顧客からの問い合わせの 70% は FAQ 検索＋定型案内で完結し、残り 30% は複雑な契約条項の解釈や複数システム照合が必要である。全件を Opus で処理しており遅延とコストが課題となっている。',
        question: '最適なモデル運用戦略はどれか？',
        options: [
          '全件を Haiku に統一し、複雑な契約解釈の精度低下は許容する',
          '軽量モデル（Haiku）で意図・難易度を高速分類し、定型 70% は Haiku/Sonnet で処理、複雑 30% のみ上位モデルへ昇格させる階層ルーティングを評価検証のうえ導入する',
          '全件で Opus の Extended Thinking を最大化する',
          'ランダムに 50% ずつモデルを振り分ける'
        ],
        answer: 1,
        explanation: '難易度に応じたモデル階層ルーティングにより、複雑案件の品質を維持したまま全体の推論コストと平均レイテンシを大幅に削減できます。'
      },
      {
        id: 'mock-q19',
        label: '模擬 19 [D6: Models & Context]',
        scenario: 'プロンプト内に「ルール」「参照文書」「出力例」「ユーザー質問」が平文で混在しており、参照文書内の表現に引きずられて出力形式が崩れることがある。',
        question: 'プロンプト構造化のベストプラクティスはどれか？',
        options: [
          'すべてを 1 つの長い段落にまとめる',
          '<rules>, <reference_docs>, <examples>, <user_input> のように XML タグで役割とデータを明確分離し、テンプレートをバージョン管理する',
          'ルール部分をすべて大文字英語に変換する',
          '出力例をすべて削除する'
        ],
        answer: 1,
        explanation: 'XML デリミタによる命令とデータの明確分離は、指示追従率の向上とプロンプトインジェクション耐性強化の両方に有効です。'
      },
      {
        id: 'mock-q20',
        label: '模擬 20 [D7: Developer Enablement]',
        scenario: '大規模開発組織で、各チームが独自に Claude Code を使い始めた結果、あるチームでは本番資格情報ファイルを読む設定になっており、別のチームでは未審査の外部 MCP を使っていた。',
        question: '全社のセキュリティ基準を統一する最善の打ち手はどれか？',
        options: [
          'Managed Settings で機密ファイル読取拒否・許可 MCP リスト・権限バイパス禁止を全端末へ強制し、必要なツールは審査済み社内プラグインとして公式提供する',
          '各チームリーダーへ週次メールで注意喚起する',
          'ローカルの CLAUDE.local.md に禁止事項を書いてもらう',
          '全員の端末から Git をアンインストールする'
        ],
        answer: 0,
        explanation: 'Managed Settings による上書き不可の強制統制と、審査済み社内プラグイン提供（安全な正規ルート）の両輪がエンタープライズ標準です。'
      },
      {
        id: 'mock-q21',
        label: '模擬 21 [D7: Developer Enablement]',
        scenario: 'GitHub Actions 上で PR ごとに Claude Code をヘッドレス実行（claude -p）して自動レビューを行っているが、巨大 PR でエージェントが無限に近いツール探索を続けて CI タイムアウトと高額課金が発生した。',
        question: 'CI/CD 運用のガバナンスとして追加すべき必須設定はどれか？',
        options: [
          '--dangerously-skip-permissions を追加して処理速度を上げる',
          '読み取り専用ツールへの権限限定（--allowedTools）に加え、最大ターン数（--max-turns）・タイムアウト・予算上限ガードレールを設定し、対象 diff のみ渡す',
          'CI タイムアウトを 24 時間へ延長する',
          '毎回の PR でリポジトリ全履歴をプロンプトへ連結する'
        ],
        answer: 1,
        explanation: '無人 CI 実行では最小権限ツール限定（--allowedTools）＋ターン数/時間/予算の決定論的上限設定＋入力 diff のスコープ限定がコスト暴走とセキュリティ事故を防ぎます。'
      }
    ]
  }
);
