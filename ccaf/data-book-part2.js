/* ==========================================================================
   CCAF Book Content — Part 2 (Domain 3 & Domain 4)
   ========================================================================== */

(function () {
  if (!window.BOOK_DATA) return;

  window.BOOK_DATA.spreads.push(
    /* ----------------------------------------------------------------------
       PART 3: DOMAIN 3 (20%) — Claude Code Configuration & Workflows
       ---------------------------------------------------------------------- */
    {
      id: 'd3-config',
      group: 'Domain 3: Claude Code Workflows (20%)',
      title: '3.1〜3.3 CLAUDE.md 階層・Commands/Skills・パス条件ルール',
      pages: [15, 16],
      chapterTag: 'Domain 3 / 20%',
      domainColor: 'var(--d3-color)',
      domainSoft: 'var(--d3-soft)',
      left: `
        <div class="chapter-kicker">Domain 3 — Claude Code Configuration &amp; Workflows (20%)</div>
        <h1 class="page-title">CLAUDE.md 階層構造とモジュール化された設定設計</h1>
        <p class="page-lead">Claude Code をチーム全体で一貫性高く運用する鍵は、<strong>適切なスコープ階層</strong>と<strong>オンデマンド読み込み（コンテキストを肥大させない設計）</strong>です。</p>

        <h2 class="section-heading"><span class="task-badge">Task 3.1</span> CLAUDE.md の階層構造と使い分け</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図3.1 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d3-1-claudemd-hierarchy.webp" alt="CLAUDE.md の4階層構造（User / Project / Local Override / Subsystem）と Git 共有境界" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図3.1: 個人・チーム共有・ローカル・サブシステムの4階層に CLAUDE.md を分離し、Git 共有と個人設定を混在させない。</div>
        </div>
        <p><code>@path/to/file.md</code> のインポート構文を使うことで、巨大な単一ファイルを避けつつモジュール構成を保てます。</p>

        <h2 class="section-heading"><span class="task-badge">Task 3.2</span> カスタム Slash Commands と Agent Skills</h2>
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
          <div class="diagram-caption">図3.2: スラッシュコマンドは人間が明示的に起動し、スキルは別ファイルとしてタスク一致時のみ自律読み込みされる。</div>
        </div>
        <p>コマンドは <code>$ARGUMENTS</code> で引数を受け取れます。DBマイグレーションや脆弱性監査の手順は Skills に置き、常時読み込まれる <code>CLAUDE.md</code> を肥大させません。</p>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 3.3</span> パス条件付きルール（<code>.claude/rules/</code> &amp; Glob）</h2>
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
          <div class="diagram-caption">図3.3: paths の glob に一致したファイル編集時のみ、そのルールをコンテキストへ注入する。</div>
        </div>
        <p>フロントエンド・バックエンド・SQL マイグレーションなど領域ごとに異なる規約がある場合、<code>.claude/rules/</code> 配下に YAML frontmatter で <code>paths</code>（glob パターン）を指定した Markdown を置きます。</p>

        <div class="code-block">
          <div class="code-header"><span>markdown — .claude/rules/api-handlers.md</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>---
paths:
  - "src/api/**/*.ts"
  - "src/routes/**/*.ts"
---

# API ハンドラ規約
- すべてのリクエストボディは Zod スキーマで検証すること
- エラー応答は RFC 9457 (Problem Details) 形式で返すこと
- SQL クエリは必ずパラメータバインディングを使用すること</code></pre>
        </div>

        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（階層＋条件読み込み）</span>
            共通原則は簡潔なルート <code>CLAUDE.md</code> に置き、領域固有ルールは <code>.claude/rules/</code>、稀に使う手順は <code>.claude/skills/</code> に分離する。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（1ファイル詰め込み）</span>
            全言語の規約・デプロイ手順・個人設定を 1,500 行のルート <code>CLAUDE.md</code> に詰め込み、重要指示が埋もれて無視される。
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: 新メンバーがルールを再現できない問題</div>
          「チームメンバー間で Claude Code の出力品質にばらつきがある」というシナリオでは、個人ディレクトリ（<code>~/.claude/</code>）に書かれたルールを<strong>リポジトリ管理の <code>CLAUDE.md</code> や <code>.claude/rules/</code> に移行して Git で共有する</strong>のが正解です。
        </div>
      `
    },

    {
      id: 'd3-workflow',
      group: 'Domain 3: Claude Code Workflows (20%)',
      title: '3.4〜3.6 Plan Mode・TDD 反復・CI/CD ヘッドレス統合',
      pages: [17, 18],
      chapterTag: 'Domain 3 / 20%',
      domainColor: 'var(--d3-color)',
      domainSoft: 'var(--d3-soft)',
      left: `
        <div class="chapter-kicker">Domain 3 — Plan Mode, TDD &amp; CI/CD Automation</div>
        <h1 class="page-title">リスクに応じた実行モードと CI/CD 自動化</h1>

        <h2 class="section-heading"><span class="task-badge">Task 3.4</span> Plan Mode と直接実行の使い分け</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図3.4 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d3-4-plan-mode.webp" alt="Plan Mode ワークフロー — 読み取り専用の計画作成から人間の承認ゲートを経て編集実行へ進む" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図3.4: Plan Mode は読み取りと計画だけで編集せず、人間の承認後に編集を実行する。</div>
        </div>
        <p>すべての作業に同じモードを使うのではなく、<strong>変更の影響範囲（Blast Radius）と不確実性</strong>でモードを選択します。</p>
        <ul>
          <li><strong>Plan Mode を使うべき場面</strong>：複数ファイルに跨る大規模リファクタリング、認証・課金など高リスク領域の変更、複数の設計アプローチがあり事前合意が必要な場合。</li>
          <li><strong>直接実行が適する場面</strong>：単一ファイルの明白なバグ修正、タイポ修正、既存パターンに沿った小規模なテスト追加など低リスク・低曖昧性タスク。</li>
        </ul>

        <h2 class="section-heading"><span class="task-badge">Task 3.5</span> TDD・検証可能な反復リファインメント</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図3.5 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d3-5-tdd-loop.webp" alt="Agentic TDD ワークフロー（Red 失敗テスト → Green 最小実装 → Refactor リファクタリングの反復サイクル）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図3.5: 失敗するテストで仕様を固定し、最小実装で通過させ、通過を保ったままリファクタリングする。</div>
        </div>
        <p>Claude Code のコード生成品質を最も高めるパターンは、<strong>検証可能なフィードバックループ（TDD）</strong>です。</p>
        <ol>
          <li>テスト・型チェック・Linter を自動実行し、エラー出力をもとに自律修正を繰り返す。</li>
          <li>テストが通った状態でリファクタリングする（Refactor）。</li>
        </ol>

        <h2 class="section-heading"><span class="task-badge">Task 3.6</span> CI/CD パイプライン統合（Headless Mode）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図3.6 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d3-6-cicd-headless.webp" alt="CI/CD ヘッドレス実行パイプライン — claude -p と --output-format json による非対話自動化" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図3.6: CI は Claude をヘッドレス（-p）で起動して構造化 JSON を受け取り、対話プロンプトは開かない。</div>
        </div>
        <p>GitHub Actions や GitLab CI などの無人環境では対話プロンプトが使えないため、必ず<strong>非対話（ヘッドレス）フラグ <code>-p</code></strong> と<strong>構造化出力 <code>--output-format json</code></strong> を組み合わせて実行します。</p>
      `,
      right: `
        <h2 class="section-heading">実践コード: GitHub Actions での PR 自動レビュー</h2>
        <div class="code-block">
          <div class="code-header"><span>yaml — .github/workflows/claude-review.yml</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>- name: Run Claude Code PR Review (Headless)
  env:
    ANTHROPIC_API_KEY: \${{ secrets.ANTHROPIC_API_KEY }}
  run: |
    git diff origin/main...HEAD | claude -p \\
      "セキュリティ脆弱性とロジックバグのみを検査し、重大度別にJSONで報告せよ" \\
      --output-format json \\
      --allowedTools "Read,Grep,Glob" \\
      --max-turns 5 > review_result.json</code></pre>
        </div>

        <h2 class="section-heading">CI/CD 統合で押さえるべき 4 原則</h2>
        <table class="ref-table">
          <thead>
            <tr><th>要素</th><th>本番 CI/CD での正しい設計</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>実行モード</strong></td><td><code>claude -p "..."</code>（非対話・終了コードで成否制御）</td></tr>
            <tr><td><strong>機械可読性</strong></td><td><code>--output-format json</code> で後続スクリプトが安全にパース</td></tr>
            <tr><td><strong>権限最小化</strong></td><td>レビュー用途なら <code>Read,Grep,Glob</code> のみ許可し、書き込みや危険 Bash を <code>deny</code></td></tr>
            <tr><td><strong>コスト制御</strong></td><td><code>--max-turns</code> と差分（diff）限定入力でトークン暴走を防止</td></tr>
          </tbody>
        </table>

        <div class="callout callout--warn">
          <div class="callout-title">Exam Trap: CI 環境でのセキュリティ境界</div>
          CI パイプラインで対話承認が通らないからといって、無条件に全権限を許可（全ツール無制限）するのは重大なアンチパターンです。PR 差分に悪意あるコメント（プロンプトインジェクション）が混入するリスクを想定し、<strong>用途最小限の <code>allowedTools</code> と <code>deny</code> 設定</strong>を必ず適用します。
        </div>
      `
    },

    {
      id: 'd3-quiz',
      type: 'quiz',
      group: 'Domain 3: Claude Code Workflows (20%)',
      title: 'Domain 3 シナリオ演習問題（全4問）',
      pages: [19, 20],
      chapterTag: 'Domain 3 演習',
      domainColor: 'var(--d3-color)',
      domainSoft: 'var(--d3-soft)',
      lead: 'CLAUDE.md 階層、.claude/rules/、Plan Mode、CI/CD ヘッドレス統合に関する実戦問題です。',
      summaryNote: 'Domain 3 の合言葉は「Git 共有の CLAUDE.md」「パス条件の .claude/rules/」「高リスクは Plan Mode」「CI は claude -p + --output-format json + 最小権限」です。',
      quizzes: [
        {
          id: 'd3-q1',
          label: 'D3-Q1',
          scenario: 'S2: Code Generation',
          stem: 'TypeScript のフロントエンド（web/）と Python のデータパイプライン（etl/）が混在するモノレポで、それぞれの領域固有のコーディング規約を互いに干渉させず Claude Code に適用したいと考えています。最適な構成はどれですか？',
          options: [
            '全員の ~/.claude/CLAUDE.md に両方の規約を手動コピーしてもらう',
            '.claude/rules/ 配下に YAML frontmatter の paths（glob パターン）を指定した個別ルールファイル（例: web/**/*.ts 用、etl/**/*.py 用）を作成し Git 管理する',
            '毎回のプロンプト冒頭に開発者が手動で規約を貼り付ける',
            'ルート CLAUDE.md に両方の規約を混在させ、モデルに推測させる'
          ],
          answer: 1,
          explanation: 'Task 3.3 の典型問題です。<code>.claude/rules/</code> と <code>paths</code>（glob パターン）により、対象ファイルを扱うときだけ該当規約が条件付きロードされ、ノイズと競合を防げます。',
          refSpread: 'd3-config'
        },
        {
          id: 'd3-q2',
          label: 'D3-Q2',
          scenario: 'S5: Claude Code for CI/CD',
          stem: 'GitHub Actions で PR が作成されるたびに Claude Code で自動セキュリティチェックを実行し、重大な問題があればビルドを失敗（Exit Code != 0）させたいと考えています。適切な実行設計はどれですか？',
          options: [
            '通常の対話モードで claude を起動し、標準入力に yes をパイプし続ける',
            'claude -p と --output-format json を使用して非対話実行し、allowedTools を読み取り系に限定したうえで JSON 結果をスクリプトで検証して終了コードを制御する',
            'CI ランナー上で全 Bash コマンドとファイル書き込みを無制限許可して自動修正コミットさせる',
            'ローカル PC で手動実行した結果を Slack に貼る運用にする'
          ],
          answer: 1,
          explanation: 'Task 3.6 の核心です。CI/CD では <code>claude -p</code>（非対話）＋<code>--output-format json</code>＋最小権限（読み取り系ツール限定）＋終了コード制御が標準アーキテクチャです。',
          refSpread: 'd3-workflow'
        },
        {
          id: 'd3-q3',
          label: 'D3-Q3',
          scenario: 'S2: Code Generation',
          stem: '認証基盤をセッション方式から JWT 方式へ移行するため、15 ファイル以上と DB スキーマに跨る変更を行う予定です。Claude Code での作業開始手順として最も適切なものはどれですか？',
          options: [
            'いきなり直接編集モードで「JWT に書き換えて」と指示し、完了後にまとめて diff を見る',
            'Plan Mode で影響範囲の調査と段階的変更計画を作成させ、チームで設計をレビュー・合意してから実装フェーズへ移行する',
            'テストスイートを一時削除してから実装を進める',
            'CLAUDE.md を空にしてモデルの自由発想に任せる'
          ],
          answer: 1,
          explanation: 'Task 3.4 の判断基準です。複数ファイルに跨る高リスクなアーキテクチャ変更では、まず <strong>Plan Mode</strong> で読み取り専用分析と設計合意を行うことで手戻りと破壊的変更を防ぎます。',
          refSpread: 'd3-workflow'
        },
        {
          id: 'd3-q4',
          label: 'D3-Q4',
          scenario: 'S2: Code Generation',
          stem: '月に一度しか実施しない「本番 DB スキーマ変更の監査手順（約 250 行のチェックリスト）」があります。日常の開発ターンでコンテキストを圧迫せずに必要な時だけ使えるようにするにはどこに配置すべきですか？',
          options: [
            'ルート CLAUDE.md の先頭に全 250 行を直接追記する',
            '独立した Agent Skill（.claude/skills/db-audit/SKILL.md）またはカスタムスラッシュコマンドとして切り出し、オンデマンドで読み込ませる',
            'すべてのソースファイルの先頭コメントに貼り付ける',
            '.mcp.json の env セクションに文字列として埋め込む'
          ],
          answer: 1,
          explanation: 'Task 3.1 / 3.2 の重要です。常時ロードされる <code>CLAUDE.md</code> は簡潔に保ち、特定業務の専門手順は <strong>Skills</strong> や <strong>Slash Commands</strong> としてオンデマンド読み込みにします。',
          refSpread: 'd3-config'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       PART 4: DOMAIN 4 (20%) — Prompt Engineering & Structured Output
       ---------------------------------------------------------------------- */
    {
      id: 'd4-prompts',
      group: 'Domain 4: Prompt & Structured Output (20%)',
      title: '4.1〜4.3 明示的基準・Few-Shot・JSON Schema & Nullable',
      pages: [21, 22],
      chapterTag: 'Domain 4 / 20%',
      domainColor: 'var(--d4-color)',
      domainSoft: 'var(--d4-soft)',
      left: `
        <div class="chapter-kicker">Domain 4 — Prompt Engineering &amp; Structured Output (20%)</div>
        <h1 class="page-title">高精度プロンプト設計とスキーマ強制の鉄則</h1>
        <p class="page-lead">本番システムにおけるプロンプトエンジニアリングは「うまく話しかける技術」ではなく、<strong>偽陽性（ノイズ）の削減</strong>と<strong>下流システムが壊れない厳密なデータ抽出</strong>を実現する工学です。</p>

        <h2 class="section-heading"><span class="task-badge">Task 4.1</span> 明示的基準とカテゴリ定義による偽陽性削減</h2>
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
          <div class="diagram-caption">図4.1: 曖昧なラベルは偽陽性を通し、境界と除外対象を明記したカテゴリ基準がノイズを止める。</div>
        </div>
        <p>自動コードレビューや分類では、命名の好みのような指摘（False Positives）が通ると、開発者はアラートを無視します。</p>
        <ul>
          <li><strong>重大度ルーブリック（Rubric）</strong>：<code>critical</code> / <code>high</code> / <code>ignore</code> の境界を具体例付きで明文化する。</li>
          <li><strong>除外対象（Negative Criteria）</strong>：フォーマッタが扱うスタイル差異や推測ベースの懸念は「報告しない」と明示する。</li>
          <li><strong>XML タグによる構造分離</strong>：<code>&lt;criteria&gt;</code>, <code>&lt;document&gt;</code>, <code>&lt;examples&gt;</code> のように命令とデータを明確に分離する。</li>
        </ul>

        <h2 class="section-heading"><span class="task-badge">Task 4.2</span> エッジケースに効く Few-Shot 設計</h2>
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
          <div class="diagram-caption">図4.2: Few-Shot は易しい例ではなく、判断が割れやすい境界・欠損・曖昧な例に集中させる。</div>
        </div>
        <p>長い自然言語ルールを書き足すよりも、<strong>境界ケース・欠損データ・曖昧表現</strong>を含む 2〜5 件の入出力ペア（Few-Shot）を示す方が、一貫性とフォーマット遵守率が劇的に向上します。</p>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 4.3</span> Tool Use + Strict JSON Schema &amp; Nullable 設計</h2>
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
          <div class="diagram-caption">図4.3: 欠損しうる項目を nullable に設計し、モデルがスキーマ充足のために値を捏造するのを防ぐ。</div>
        </div>
        <p>構造化データ抽出では、<code>tool_choice</code> で特定ツールの JSON Schema 出力を強制します。ここで試験最頻出の落とし穴が<strong>「Nullable フィールドの設計」</strong>です。</p>

        <div class="code-block">
          <div class="code-header"><span>json — invoice_extraction_schema.json</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>{
  "name": "record_invoice",
  "input_schema": {
    "type": "object",
    "properties": {
      "vendor_name": { "type": ["string", "null"] },
      "invoice_date": { "type": ["string", "null"], "description": "YYYY-MM-DD or null if absent" },
      "total_amount": { "type": ["number", "null"] },
      "currency": { "type": ["string", "null"], "enum": ["JPY", "USD", "EUR", null] },
      "source_quote": { "type": "string", "description": "原文の該当箇所をそのまま引用" }
    },
    "required": ["vendor_name", "invoice_date", "total_amount", "currency", "source_quote"]
  }
}</code></pre>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: Schema は「形状（Shape）」を保証するが「真実性（Truth）」は保証しない</div>
          請求書に支払期日が書かれていないのに、スキーマで <code>due_date</code> を non-nullable な必須文字列にしてしまうと、モデルはスキーマを満たすために<strong>架空の日付を捏造（ハルシネーション）</strong>します。欠損しうる項目は必ず <code>nullable</code>（<code>["string", "null"]</code>）にし、「記載がなければ null を返す」と明記します。
        </div>
      `
    },

    {
      id: 'd4-batch',
      group: 'Domain 4: Prompt & Structured Output (20%)',
      title: '4.4〜4.6 検証ループ・Message Batches API・独立レビュー',
      pages: [23, 24],
      chapterTag: 'Domain 4 / 20%',
      domainColor: 'var(--d4-color)',
      domainSoft: 'var(--d4-soft)',
      left: `
        <div class="chapter-kicker">Domain 4 — Validation, Batching &amp; Multi-Pass Review</div>
        <h1 class="page-title">検証リトライ・非同期バッチ・自己評価盲点の克服</h1>

        <h2 class="section-heading"><span class="task-badge">Task 4.4</span> バリデーション＆フィードバック付きリトライループ</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図4.4 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d4-4-validation-retry.webp" alt="意味的バリデーションとフィードバック付きリトライループ（合格保存・エラー差分返却再生成・上限超過時HITLエスカレーション）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図4.4: 意味的バリデーションが不合格なら具体的な不整合エラーを戻して再生成し、上限超過時は人間へ回す。</div>
        </div>
        <p>JSON パースに成功しても、意味的な誤り（例：明細の小計合計と総額が一致しない、開始日が終了日より後）は起こり得ます。</p>
        <p>コード側で意味的バリデーション（Semantic Validation）を行い、どのフィールドがなぜ不正かを添えて再試行（Retry-with-Feedback）します。リトライ上限（例：2〜3回）を超えたら無限ループさせず、人間レビューキューへルーティングする。</p>

        <h2 class="section-heading"><span class="task-badge">Task 4.5</span> Message Batches API（非同期大量処理）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図4.5 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d4-5-message-batches.webp" alt="Message Batches API 非同期パイプライン（JSONL投入・50%割引24h SLA・custom_id 突合・失敗分のみ部分リトライ）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図4.5: 非リアルタイムの大量処理は Message Batches API へ投入し、custom_id で元データと正確に突合する。</div>
        </div>
        <p>リアルタイム応答が不要なワークロード（数万件のドキュメント抽出、夜間の一括コード監査、評価セットの大量実行）には <strong>Message Batches API</strong> を採用します。</p>
        <ul>
          <li><strong>50% のコスト削減</strong>：通常 API の半額で大量リクエストを処理。</li>
          <li><strong>24時間 SLA</strong>：非同期処理のため、インタラクティブなチャットや即時応答必須の画面には不向き。</li>
          <li><strong><code>custom_id</code></strong>：各リクエストに一意の ID を付与し、順不同で返るバッチ結果を元データと正確に突き合わせる。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 4.6</span> マルチインスタンス＆マルチパス独立レビュー</h2>
        <p>同じ会話セッションの中でモデルにコードを生成させた直後、「今のコードにバグがないか自分でチェックして」と指示しても、モデルは直前の自分の判断を正当化する<strong>自己評価盲点（Self-Evaluation Blind Spot）</strong>に陥ります。</p>

        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図4.6 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/d4-6-independent-review.webp" alt="独立コンテキスト分離によるマルチパスレビュー構成（生成セッションと新鮮な観点別レビューパスを分離）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図4.6: 生成とレビューのコンテキストを完全分離し、観点別パスで網羅性と精度を両立する。</div>
        </div>

        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（独立・専門パス）</span>
            生成とは別の新規インスタンスに成果物＋仕様のみを渡し、「セキュリティ」「整合性」など単一観点ごとのパスで検査する。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（同一会話の自己確認）</span>
            生成直後に「間違いがないか確認して」と聞き、さらに1回のプロンプトで10個の観点を同時にチェックさせる。
          </div>
        </div>
      `
    },

    {
      id: 'd4-quiz',
      type: 'quiz',
      group: 'Domain 4: Prompt & Structured Output (20%)',
      title: 'Domain 4 シナリオ演習問題（全4問）',
      pages: [25, 26],
      chapterTag: 'Domain 4 演習',
      domainColor: 'var(--d4-color)',
      domainSoft: 'var(--d4-soft)',
      lead: '明示的基準、Nullable スキーマ、検証リトライ、Message Batches API、独立レビューに関するシナリオ演習です。',
      summaryNote: 'Domain 4 では「Nullable で捏造防止」「JSON パース成功 != 業務正確性（Semantic Check + Feedback Retry）」「非同期大量処理は Batches API（50%OFF）」「自己レビューは別インスタンス」が鉄板の正解軸です。',
      quizzes: [
        {
          id: 'd4-q1',
          label: 'D4-Q1',
          scenario: 'S6: Structured Data Extraction',
          stem: '契約書から「解約予告期間（notice_period_days）」を JSON Schema 強制ツールで抽出していますが、解約予告期間の記載がない契約書でもモデルが「30」などの架空の数字を入れてしまいます。最も適切な対策はどれですか？',
          options: [
            'スキーマで notice_period_days を nullable（["integer", "null"]）に変更し、記載がない場合は推測せず null を返すよう明記する',
            'temperature を 0.9 に上げて多様な値が出るようにする',
            'JSON Schema の使用をやめ、プレーンテキストで出力させる',
            'default 値として常に 30 を自動補完する'
          ],
          answer: 0,
          explanation: 'Task 4.3 の最頻出パターンです。non-nullable な必須項目は欠損文書でモデルの捏造を強制してしまいます。<code>nullable</code> 設計が正解です。',
          refSpread: 'd4-prompts'
        },
        {
          id: 'd4-q2',
          label: 'D4-Q2',
          scenario: 'S6: Structured Data Extraction',
          stem: '請求書抽出パイプラインで JSON の構造検証は毎回通るものの、明細行の合計金額と抽出された total_amount が一致しないケースが 4% 発生しています。最も信頼性の高い解決策はどれですか？',
          options: [
            'JSON Schema に合致しているため、そのまま会計システムへ登録する',
            'コードで明細合計と総額の検算（意味的バリデーション）を行い、不一致時は具体的な差分エラーをフィードバックして再抽出を最大数回リトライし、解消しなければ人間レビューへ回す',
            '不一致が起きたらエラー内容を伝えずに全く同じリクエストを 10 回再送する',
            'プロンプトに「計算を間違えないで」と1行追加するだけにする'
          ],
          answer: 1,
          explanation: 'Task 4.4 の検証＆フィードバック付きリトライループです。エラー理由を具体的にフィードバックして自己修正させ、上限後は HITL へ回します。',
          refSpread: 'd4-batch'
        },
        {
          id: 'd4-q3',
          label: 'D4-Q3',
          scenario: 'S6: Structured Data Extraction',
          stem: '毎月 50,000 件の過去の領収書アーカイブを一括で構造化データへ変換する夜間バッチを構築します。翌朝までに完了すればよく、API コストを最小化したい場合、最適なアプローチはどれですか？',
          options: [
            '通常 Messages API を 1 件ずつ直列実行する',
            'Message Batches API を使用し、各領収書に custom_id を付与して非同期一括処理する（50% コスト削減）',
            'リアルタイムストリーミング（stream: true）を有効にして並列実行する',
            'すべての領収書 50,000 件を 1 つのプロンプトに結合して送信する'
          ],
          answer: 1,
          explanation: 'Task 4.5 の典型問題です。即時性が不要な大量処理には <strong>Message Batches API</strong>（最大24時間SLA・50%コスト削減・<code>custom_id</code> で紐付け）を選びます。',
          refSpread: 'd4-batch'
        },
        {
          id: 'd4-q4',
          label: 'D4-Q4',
          scenario: 'S5: Claude Code for CI/CD',
          stem: '複雑な決済ロジックのコードを生成したあと、品質を高めるための AI レビュー工程を組み込みます。見落とし（偽陰性）を最も減らせる設計はどれですか？',
          options: [
            'コードを生成した同じ会話の最後で「バグがないか自分で確認して」と質問する',
            '生成とは別の独立した新規インスタンスを起動し、セキュリティ観点とロジック整合性観点など複数の専門パスに分けてレビューさせる',
            'プロンプトを 10 文字以内に短くしてモデルの直感に任せる',
            'レビュー結果を出力せず、修正済みコードだけを上書き保存させる'
          ],
          answer: 1,
          explanation: 'Task 4.6 の原則です。同一会話での自己レビューは自己評価盲点（バイアス）が働くため、<strong>新規コンテキストの別インスタンス</strong>かつ<strong>観点別マルチパス</strong>で検査します。',
          refSpread: 'd4-batch'
        }
      ]
    }
  );
})();
