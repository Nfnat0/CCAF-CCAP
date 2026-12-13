/* ==========================================================================
   CCAP Book Content — Part 1 (Cover, Mindmap Entry, Domain 1 & Domain 2)
   Deep Enterprise Architecture Edition
   ========================================================================== */

window.BOOK_DATA = {
  id: 'ccap-professional',
  shortTitle: 'CCAP 完全攻略本',
  title: 'Claude Certified Architect – Professional 完全対策テキスト＆問題集',
  spreads: [
    /* ----------------------------------------------------------------------
       Spread 0: Cover & Exam Blueprint
       ---------------------------------------------------------------------- */
    {
      id: 'cover',
      group: 'はじめに',
      title: '表紙・CCAP 試験概要',
      pages: ['i', 'ii'],
      chapterTag: 'CCAR-P',
      left: `
        <div class="cover-page">
          <div>
            <span class="cover-badge">ANTHROPIC CERTIFICATION / EXAM CCAR-P</span>
            <h1 class="cover-title">Claude Certified Architect<br>— Professional</h1>
            <p class="cover-subtitle">エンタープライズ本番統合・評価・ガバナンス・ライフサイクル運用を体系化する上位認定完全攻略本</p>
            <div class="cover-accent-rule"></div>
            <p><strong>CCAP（Exam CCAR-P）</strong>は、Foundations（CCAF）で扱う実装パターンを土台に、<strong>全社規模の本番システム設計・マルチクラウド展開・定量評価・規制準拠ガバナンス・ステークホルダー合意</strong>までを一貫して問うシニアアーキテクト向け認定試験です。</p>
            <p>「どの構成なら法規制・SLA・コスト上限・組織統制を同時に満たせるか」という高度なトレードオフ判断を、全7ドメイン講義・6つのエンタープライズ本番シナリオ総覧・1ページ全概念マップ・41問の実戦演習で徹底的に習得します。</p>
          </div>
          <div>
            <div class="exam-spec-grid">
              <div class="spec-card">
                <div class="spec-val">70問 / 120分</div>
                <div class="spec-label">採点60問＋調査10問（Pearson VUE）</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">720 / 1,000</div>
                <div class="spec-label">合格スコア基準（スケールスコア）</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">7 Domains</div>
                <div class="spec-label">エンタープライズ全領域28コンピテンシー</div>
              </div>
              <div class="spec-card">
                <div class="spec-val">41問 + 28カード</div>
                <div class="spec-label">章末演習20問＋巻末模擬21問＋暗記カード</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
              <button type="button" class="topbar-btn topbar-btn--accent" data-jump="mindmap">全体マインドマップを開く（M）</button>
              <button type="button" class="topbar-btn" data-jump="d1-rag">Domain 1 講義をはじめる →</button>
              <button type="button" class="topbar-btn" data-jump="mock-exam">巻末模擬試験へ</button>
            </div>
          </div>
        </div>
      `,
      right: `
        <div class="chapter-kicker">出題構成と配点ウェイト</div>
        <h2 class="page-title">7つの試験ドメインと攻略マップ</h2>
        <p class="page-lead">上位試験では <strong>Integration（19%）</strong>・<strong>Solution Design（17%）</strong>・<strong>Evaluation（16%）</strong> の上位3領域だけで全体の 52% を占めます。さらに Governance と Lifecycle（計28%）で企業本番ならではの判断力が問われます。</p>

        <table class="ref-table">
          <thead>
            <tr><th>Domain</th><th>領域名</th><th>配点</th><th>講義</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>D1</strong></td><td>Integration（RAG / MCP / クラウド展開）</td><td><strong>19%</strong></td><td><a href="#d1-rag">1.1〜1.4</a></td></tr>
            <tr><td><strong>D2</strong></td><td>Solution Design &amp; Architecture</td><td><strong>17%</strong></td><td><a href="#d2-paradigms">2.1〜2.4</a></td></tr>
            <tr><td><strong>D3</strong></td><td>Evaluation, Testing &amp; Optimization</td><td><strong>16%</strong></td><td><a href="#d3-evals">3.1〜3.4</a></td></tr>
            <tr><td><strong>D4</strong></td><td>Governance, Safety &amp; Risk Management</td><td><strong>14%</strong></td><td><a href="#d4-security">4.1〜4.4</a></td></tr>
            <tr><td><strong>D5</strong></td><td>Stakeholder Communication &amp; Lifecycle</td><td><strong>14%</strong></td><td><a href="#d5-lifecycle">5.1〜5.4</a></td></tr>
            <tr><td><strong>D6</strong></td><td>Claude Models, Prompting &amp; Context Eng.</td><td><strong>13%</strong></td><td><a href="#d6-context">6.1〜6.4</a></td></tr>
            <tr><td><strong>D7</strong></td><td>Developer Productivity &amp; Enablement</td><td><strong>7%</strong></td><td><a href="#d7-enablement">7.1〜7.4</a></td></tr>
          </tbody>
        </table>

        <div class="callout">
          <div class="callout-title">CCAF との決定的な違い（Professional の視点）</div>
          CCAF が「単一アプリを正しく作る力」を測るのに対し、CCAP は<strong>「既存の企業基盤・セキュリティ部門・経営層・コスト上限・モデル世代交代の中で本番システムを持続運用する力」</strong>を測ります。技術的に華麗でも、過剰複雑・未検証・権限境界が曖昧な選択肢はすべて罠です。
        </div>
      `
    },

    /* ----------------------------------------------------------------------
       Spread 1: 1-Page Interactive Semantic-Zoom Mindmap
       ---------------------------------------------------------------------- */
    {
      id: 'mindmap',
      type: 'mindmap',
      group: '全体俯瞰',
      title: '全概念マインドマップ（拡大縮小LOD）',
      pages: ['MAP'],
      chapterTag: 'Mindmap'
    },

    /* ======================================================================
       DOMAIN 1: Integration (19%)
       ====================================================================== */
    {
      id: 'd1-rag',
      group: 'Domain 1: Integration (19%)',
      title: '1.1〜1.2 エンタープライズ RAG・ハイブリッド検索・Pre-Retrieval ACL',
      pages: [1, 2],
      chapterTag: 'Domain 1 / 19%',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      left: `
        <div class="chapter-kicker">Domain 1 — Integration (19%)</div>
        <h1 class="page-title">エンタープライズ RAG パイプラインと権限境界</h1>
        <p class="page-lead">全社ナレッジを扱う本番 RAG が失敗する最大の原因は「モデルが賢くないから」ではなく、<strong>検索段階で正しい根拠チャンクが取得できていないこと（Recall 不足）</strong>と、<strong>文書権限（ACL）の適用位置の誤り</strong>にあります。</p>

        <h2 class="section-heading"><span class="task-badge">Task 1.1</span> Contextual Retrieval とハイブリッド検索</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.1 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p1-1-enterprise-rag.webp" alt="本番エンタープライズ RAG パイプライン（Contextual Retrieval、Vector+BM25 ハイブリッド検索＋RRF、Cross-Encoder Reranker、Claude 生成）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.1: 文脈付与チャンキング＋ハイブリッド検索＋リランキングの3段構成で検索失敗率を大幅に圧縮する。</div>
        </div>
        <p>従来の「固定 500 文字分割＋密ベクトル検索」が本番で破綻するメカニズムは明確です。例えば財務報告書のチャンクに「売上は前期比 3% 増加した」とだけ書かれていても、どの会社のどの四半期かが抜け落ちるため検索にヒットしません。</p>
        <ul>
          <li><strong>構造認識チャンキング</strong>：見出し・条文・表・コードブロックの境界で分割し、表のヘッダ行や親セクション見出しをチャンクのメタデータとして保持します。</li>
          <li><strong>Contextual Retrieval（文脈付与）</strong>：索引化時に Claude で「このチャンクが文書全体のどの位置づけか」を 50〜100 トークンの短い文脈説明として生成し、チャンク先頭へ結合してから Embedding と BM25 の両方に登録します（Prompt Caching を使えば索引化コストも低く抑えられます）。</li>
          <li><strong>ハイブリッド検索（Vector + BM25）＋ RRF</strong>：密ベクトルは言い換えや概念検索に強い反面、型番（<code>XR-9042</code>）・エラーコード（<code>E-401</code>）・社員IDなどの完全一致に弱い弱点があります。BM25（語彙検索）と並列実行し、<strong>Reciprocal Rank Fusion（RRF）</strong>で統合後、Cross-Encoder 等の <strong>Reranker</strong> で上位 5〜10 件へ絞り込みます。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 1.2</span> Pre-Retrieval ACL とデータ鮮度・マルチテナント運用</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.2 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p1-2-pre-retrieval-acl.webp" alt="Pre-Retrieval ACL（採用）と Post-Retrieval プロンプトフィルタ（罠）の比較アーキテクチャ" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.2: 文書権限は必ず検索クエリ段階（Pre-Retrieval）で決定論的にフィルタリングする。</div>
        </div>

        <p>企業内検索では「人事部のみ閲覧可」「特定プロジェクト参加者のみ閲覧可」といった複雑な権限（ACL）が存在します。モデルに一度渡した文書をプロンプトで隠させるのはセキュリティ境界として成立しません。</p>

        <div class="code-block">
          <div class="code-header"><span>typescript — pre_retrieval_acl_search.ts</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>// 認証済み JWT から解決したユーザー属性（LLM には改ざんさせない）
const results = await searchEngine.hybridQuery({
  query: userQuestion,
  filter: {
    tenant_id: authContext.tenantId,            // テナント境界を強制
    acl_principals: { anyOf: authContext.groups }, // Pre-Retrieval ACL
    status: 'published',
    effective_until: { gte: nowIso }            // 失効文書を除外
  },
  topK: 50,
  rerankTopN: 8
});</code></pre>
        </div>

        <h2 class="section-heading">インデックス鮮度と削除同期（Staleness 対策）</h2>
        <table class="ref-table">
          <thead>
            <tr><th>運用課題</th><th>本番推奨アーキテクチャ</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>更新遅延（Staleness）</strong></td><td>夜間フル再構築だけに頼らず、SharePoint/Confluence 等の Webhook や DB の CDC イベント駆動で<strong>増分インデックス更新（Incremental Upsert）</strong>を実行する。</td></tr>
            <tr><td><strong>削除・権限剥奪の反映</strong></td><td>元文書が削除・非公開化されたら即座にトゥームストーン削除イベントを発火し、古いチャンクが回答根拠に残り続けるのを防ぐ。</td></tr>
            <tr><td><strong>出典と版の追跡</strong></td><td>全チャンクに <code>doc_id</code>・<code>version</code>・<code>updated_at</code>・<code>source_url</code> を保持し、回答とセットで検証可能にする。</td></tr>
          </tbody>
        </table>

        <div class="callout">
          <div class="callout-title">Exam Trap: 「上位モデルに替えれば RAG 精度が上がる」の罠</div>
          RAG の誤答原因の大半は生成能力ではなく<strong>検索（Retrieval）で正しい文書が Top-K に入っていないこと</strong>です。まず検索層の Recall@K を計測し、チャンキング・ハイブリッド検索・リランキングを改善するのが王道です。
        </div>
      `
    },

    {
      id: 'd1-platforms',
      group: 'Domain 1: Integration (19%)',
      title: '1.3〜1.4 MCP トランスポート・ネイティブツール・マルチクラウド選定',
      pages: [3, 4],
      chapterTag: 'Domain 1 / 19%',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      left: `
        <div class="chapter-kicker">Domain 1 — Protocols, Native Tools &amp; Cloud Platforms</div>
        <h1 class="page-title">エンタープライズ MCP とプラットフォーム選定</h1>
        <p class="page-lead">プロトタイプ段階ではローカル MCP や単一 API キーで動きますが、全社本番では<strong>「誰の権限でツールを実行したか」の委譲認証</strong>と、<strong>既存クラウドのセキュリティ境界・契約要件</strong>を満たす展開設計が不可欠です。</p>

        <h2 class="section-heading"><span class="task-badge">Task 1.3</span> MCP トランスポートと認証委譲（On-Behalf-Of）</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.3 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p1-3-enterprise-mcp.webp" alt="ローカル MCP（stdio）とエンタープライズ共有 MCP（Streamable HTTP + OAuth 2.1 On-Behalf-Of）の比較構成" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.3: エンタープライズ共有 MCP は Streamable HTTP＋ユーザー別 OAuth 委譲で最小権限と監査性を両立する。</div>
        </div>

        <h2 class="section-heading">ファーストパーティ（ネイティブ）ツール vs カスタムツール</h2>
        <p>すべてを自作 MCP サーバーで実装する前に、Anthropic 提供のネイティブツールと既存 API 連携を適切に使い分けます。</p>
        <ul>
          <li><strong>Code Execution（隔離サンドボックス）</strong>：財務集計・統計処理・CSV 解析・グラフ生成など、LLM の暗算では誤差が出る処理を決定論的な Python 実行へ委譲します。</li>
          <li><strong>Web Search / Web Fetch</strong>：最新の公開情報取得と出典 URL 帰属が必要な調査業務。機密クエリが外部検索へ漏れないようクエリ境界を制御します。</li>
          <li><strong>Computer Use</strong>：API が一切存在しないレガシー業務画面（旧 ERP・デスクトップアプリ）の自動化に限定。必ず隔離 VM・画面操作ログ記録・不可逆操作前の人間承認ゲートと組み合わせます。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 1.4</span> Anthropic API vs. Bedrock vs. Vertex AI</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図1.4 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p1-4-platform-selection.webp" alt="マルチプラットフォーム選定マトリクス（Anthropic Direct API、Amazon Bedrock、Google Cloud Vertex AI の比較とプロバイダ抽象化層）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図1.4: 要件（データ所在地・VPC閉域・既存IAM/課金・最新機能優先度）に応じて展開基盤を選定する。</div>
        </div>

        <p>プラットフォーム選定は「どれが一番優れているか」ではなく、<strong>顧客企業の既存クラウド統制・法規制・SLA 要件との適合度</strong>で決まります。</p>
        <table class="ref-table">
          <thead>
            <tr><th>判断軸</th><th>選定の指針（本試験の着眼点）</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>閉域網・IAM 統合</strong></td><td>AWS PrivateLink / KMS / CloudTrail 必須なら <strong>Bedrock</strong>、GCP VPC-SC / BigQuery 密結合なら <strong>Vertex AI</strong>。</td></tr>
            <tr><td><strong>データ所在地（Data Residency）</strong></td><td>EU / 日本リージョン内で推論処理を完結させる要件がある場合は、リージョン固定エンドポイントを提供するクラウド基盤を選定。</td></tr>
            <tr><td><strong>最新機能・最速検証</strong></td><td>新モデル・最新ネイティブツール・拡張ベータ機能を最優先で使いたいスタートアップや独立 SaaS は <strong>Anthropic Direct API</strong>。</td></tr>
            <tr><td><strong>スループット保証</strong></td><td>大規模イベント等で安定した TPM/RPM が必須なら、Bedrock / Vertex の <strong>Provisioned Throughput</strong> または専用キャパシティ契約を検討。</td></tr>
          </tbody>
        </table>

        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（プロバイダ抽象化）</span>
            アプリ層とモデル呼び出しの間に薄いアダプタ層を置き、Bedrock 障害時に別リージョンや Direct API へ切替可能にする。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（共有管理者キー）</span>
            全社員向け MCP サーバーに管理者 API キーを1本だけ埋め込み、一般社員が役員専用データまで取得できてしまう。
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: 共有サービスアカウントでの MCP 接続</div>
          全社員が使う社内検索 MCP サーバーに「管理者権限の単一 API キー」を設定するのは <strong>Confused Deputy（権限昇格）脆弱性</strong>です。必ず<strong>呼び出し元ユーザーの OAuth トークンを伝播（On-Behalf-Of）</strong>させ、下流システムの権限チェックをそのまま効かせます。
        </div>
      `
    },

    {
      id: 'd1-quiz',
      type: 'quiz',
      group: 'Domain 1: Integration (19%)',
      title: 'Domain 1 章末シナリオ演習（4問）',
      pages: [5, 6],
      chapterTag: 'D1 Practice',
      domainColor: 'var(--d1-color)',
      domainSoft: 'var(--d1-soft)',
      introTitle: 'Domain 1 実戦演習（Integration）',
      introLead: 'RAG パイプライン、Pre-Retrieval ACL、エンタープライズ MCP、マルチクラウド選定の判断力を確認しましょう。',
      quizzes: [
        {
          id: 'd1-q1',
          label: '問 1.1 [D1: RAG 設計]',
          scenario: '全社 50 万件の製品仕様書と障害報告書を対象とした RAG システムで、「型番 XR-9042 のエラーコード E-401 への対処法」といった質問に対して、意味的に似た別製品の記事ばかりがヒットし正答率が低い。',
          question: '最も効果的なアーキテクチャ改善はどれか？',
          options: [
            'チャンクサイズを 4,000 トークンに拡大してコンテキストに多く詰め込む',
            '密ベクトル検索に BM25（語彙検索）を組み合わせたハイブリッド検索＋Reranker と Contextual Retrieval を導入する',
            'システムプロンプトに「型番を間違えないよう慎重に確認してください」と追記する',
            'より上位の推論モデルに変更し、Extended Thinking のトークン予算を最大化する'
          ],
          answer: 1,
          explanation: '型番やエラーコードのような完全一致が重要なクエリは密ベクトル検索だけでは取りこぼします。BM25（語彙検索）とのハイブリッド検索＋RRF＋Reranker、さらに各チャンクへ製品名・文書文脈を補う Contextual Retrieval を組み合わせることで検索 Recall@K を抜本的に改善できます。プロンプトや上位モデル変更では「検索で見つかっていない文書」を補えません。'
        },
        {
          id: 'd1-q2',
          label: '問 1.2 [D1: RAG ACL]',
          scenario: '人事部・法務部・営業部の文書が混在する社内ナレッジベースを Claude で検索可能にしたい。一般営業社員が人事評価文書の内容を引き出せないようにする要件がある。',
          question: 'セキュリティ要件を満たす正しい設計はどれか？',
          options: [
            '全ドキュメントを検索し、システムプロンプトで「営業社員には人事文書を要約しないこと」と指示する',
            '回答生成後に別の LLM で「機密情報が含まれていないか」を検閲する',
            '検索インデックスに文書ごとの ACL メタデータを保持し、検索クエリ実行前（Pre-Retrieval）に呼び出し元ユーザーの所属グループで強制フィルタリングする',
            '人事文書だけベクトル埋め込みの次元数を変えて別空間に保存する'
          ],
          answer: 2,
          explanation: 'プロンプト指示（選択肢A）や生成後 LLM 検閲（選択肢B）は確率的であり、間接プロンプトインジェクションや言い換えで突破される恐れがあります。検索エンジン層でクエリ実行前に決定論的 ACL フィルタを適用し、権限外文書をそもそもモデルへ渡さない Pre-Retrieval ACL が唯一の安全な境界です。'
        },
        {
          id: 'd1-q3',
          label: '問 1.3 [D1: プラットフォーム選定]',
          scenario: '金融機関が既存 AWS 環境（PrivateLink・KMS 暗号化・CloudTrail 監査・既存 AWS エンタープライズ契約）の中で、データを外部インターネットに出さず Claude を本番利用したい。',
          question: '最優先で検討すべき展開プラットフォームはどれか？',
          options: [
            '開発者個人の API キーを使った Anthropic Direct API',
            'Amazon Bedrock（VPC エンドポイント＋IAM ロール＋CloudTrail 監査連携）',
            'クライアントブラウザから直接 Anthropic API を呼び出す SPA 構成',
            '公開プロキシ経由でローカル Claude Code を常駐させる構成'
          ],
          answer: 1,
          explanation: '既存 AWS の VPC 閉域接続（PrivateLink）、IAM ロール、顧客管理 KMS キー、CloudTrail 監査ログ、既存 AWS 予算枠（EDP）をそのまま活かせる Amazon Bedrock が要件に最も合致します。ブラウザ直呼び出しは API キー漏洩の重大リスクがあり論外です。'
        },
        {
          id: 'd1-q4',
          label: '問 1.4 [D1: エンタープライズ MCP]',
          scenario: '社内 Jira・Confluence・CRM に接続する共有 MCP サーバーを 500 名の社員向けに構築する。各社員は自身がアクセス権を持つチケットのみ閲覧・更新できる必要がある。',
          question: '適切なトランスポートと認証設計はどれか？',
          options: [
            '各社員の端末に管理者 API トークンを埋め込んだ stdio MCP サーバーを配布する',
            'Streamable HTTP ベースの共有 MCP サーバーを構築し、OAuth 2.1 で呼び出し元ユーザーごとの委譲トークンを使って下流 API を実行する',
            '共有 MCP サーバーに全権限のサービスアカウントを設定し、プロンプトでアクセス制御する',
            'MCP を使わず、毎晩全チケットを CSV 出力して CLAUDE.md に追記する'
          ],
          answer: 1,
          explanation: '多人数が利用する共有 MCP サーバーは Streamable HTTP を採用し、OAuth 2.1 によるユーザー委譲トークン（On-Behalf-Of）で下流 API を叩くことで、最小権限と「誰が実行したか」の監査性を両立できます。管理者トークンの共有は Confused Deputy 脆弱性を招きます。'
        }
      ]
    },

    /* ======================================================================
       DOMAIN 2: Solution Design and Architecture (17%)
       ====================================================================== */
    {
      id: 'd2-paradigms',
      group: 'Domain 2: Solution Design & Architecture (17%)',
      title: '2.1〜2.2 設計パラダイム選定・検証可能ステージ・冪等ハンドオフ',
      pages: [7, 8],
      chapterTag: 'Domain 2 / 17%',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      left: `
        <div class="chapter-kicker">Domain 2 — Solution Design &amp; Architecture (17%)</div>
        <h1 class="page-title">最小複雑性の原則と検証可能アーキテクチャ</h1>
        <p class="page-lead">シニアアーキテクトに最も求められる判断は<strong>「エージェントを使わない勇気（Simplicity First）」</strong>です。自律性を上げるほどトークン消費・遅延・エラー表面積は指数関数的に増えるため、問題構造に応じて最小の複雑度を選びます。</p>

        <h2 class="section-heading"><span class="task-badge">Task 2.1</span> 設計パラダイムの選定スペクトラム</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図2.1 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p2-1-simplicity-spectrum.webp" alt="アーキテクチャ複雑度スペクトラム（Augmented LLM → Deterministic Workflow → Autonomous Agent → Multi-Agent System）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図2.1: 要件を満たせる最もシンプルなパラダイムから検討し、根拠なくマルチエージェント化しない。</div>
        </div>

        <h2 class="section-heading">決定論的ワークフローの代表的パターン</h2>
        <ul>
          <li><strong>Prompt Chaining（直列連鎖）</strong>：タスクを固定ステップ（要約 → 翻訳 → 審査）に分解し、各ステップ間にコードのゲートチェックを挟む。</li>
          <li><strong>Routing（分類分岐）</strong>：軽量モデルで意図分類し、カテゴリ別に最適化された専用プロンプト・専用モデルへルーティングする。</li>
          <li><strong>Parallelization（並列化）</strong>：独立した複数観点の評価（Sectioning）や、高リスク判断の複数投票（Voting）を同時実行してレイテンシを抑える。</li>
          <li><strong>Evaluator-Optimizer（生成＋評価ループ）</strong>：明確な合格基準があるコード生成・抽出に対し、別コンテキストの評価器がフィードバックして反復改善する。</li>
        </ul>
      `,
      right: `
        <h2 class="section-heading"><span class="task-badge">Task 2.2</span> 検証可能ステージと冪等（Idempotent）設計</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図2.2 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p2-2-checkpointed-idempotency.webp" alt="検証可能ステートマシン＆冪等ハンドオフ（JSON Schema検証・HITL承認・idempotency_key・永続チェックポイントストア）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図2.2: 各ステージ間に決定論的チェックポイントと冪等キーを置くことで、障害時の安全な途中再開を実現する。</div>
        </div>

        <p>本番の業務処理では「第 2 ステージまでは成功したが、第 3 ステージの外部 API でタイムアウトした」という部分失敗が日常的に起きます。これを安全に復旧させるには以下の 3 要素が必須です。</p>
        <ul>
          <li><strong>スキーマ契約（Structured Contract）</strong>：ステージ間の受け渡しを自然言語ではなく JSON Schema で厳密検証し、異常データを次工程へ流さない。</li>
          <li><strong>チェックポイント永続化</strong>：各ステージの確定出力を DB やワークフローエンジン（Temporal / Step Functions 等）に保存し、再実行時に前段の推論コストを再消費しない。</li>
          <li><strong>決定論的冪等キー（Idempotency Key）</strong>：請求IDや注文ID＋ステージ名から一意キー（例：<code>refund:ORD-4821:v1</code>）を生成し、リトライ時の二重決済・二重作成を構造的に防ぐ。</li>
        </ul>

        <div class="compare-grid">
          <div class="compare-box compare-box--do">
            <span class="compare-label">GOOD（再現性・監査性が高い）</span>
            注文キャンセル受付を「分類 → ポリシー判定コード → 冪等キー付き返金API」の決定論的ワークフローとして実装。
          </div>
          <div class="compare-box compare-box--dont">
            <span class="compare-label">ANTI-PATTERN（過剰自律）</span>
            全手順を自由な自律エージェントに丸投げし、タイムアウト再試行で同じ顧客に2回返金してしまう。
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">Exam Trap: 副作用ツールとリトライの組み合わせ</div>
          外部 API のタイムアウト後にエージェントが自動で再呼び出しする際、<strong>冪等キー（Idempotency Key）</strong>がないと二重決済や重複チケット発行が発生します。「プロンプトで2回呼ぶなと書く」や「temperature=0」はネットワーク障害による再送を防げません。
        </div>
      `
    },

    {
      id: 'd2-tradeoffs',
      group: 'Domain 2: Solution Design & Architecture (17%)',
      title: '2.3〜2.4 レイテンシ・コスト・精度トレードオフと高可用性設計',
      pages: [9, 10],
      chapterTag: 'Domain 2 / 17%',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      left: `
        <div class="chapter-kicker">Domain 2 — Performance, Cost &amp; Resilience</div>
        <h1 class="page-title">SLA 要件に応じた性能最適化と障害耐性</h1>
        <p class="page-lead">アーキテクチャ設計では「最高精度・最速・最安」を同時に満たす銀の弾丸はありません。業務 SLA（TTFT、総処理時間、スループット、月額予算、許容誤答率）を明文化し、適切な技術レバーを選びます。</p>

        <h2 class="section-heading"><span class="task-badge">Task 2.3</span> 4軸トレードオフ（Latency / Throughput / Cost / Accuracy）</h2>
        <table class="ref-table">
          <thead>
            <tr><th>要件シナリオ</th><th>最優先レバー</th><th>避けるべき設計</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>リアルタイム顧客チャット（p95 &lt; 2s）</strong></td><td>Streaming（TTFT短縮）＋Prompt Caching＋Haiku/Sonnet</td><td>同期直列マルチエージェントや過度な思考予算</td></tr>
            <tr><td><strong>夜間 10万件の契約書抽出</strong></td><td><strong>Message Batches API（50%割安）</strong>＋並列キュー</td><td>通常同期 API を直列ループで実行</td></tr>
            <tr><td><strong>高リスク法務・医療判断</strong></td><td>Opus / Extended Thinking ＋ 複数パス検証 ＋ HITL</td><td>単発軽量モデルによる無検証自動確定</td></tr>
            <tr><td><strong>独立した多観点分析（総時間短縮）</strong></td><td>非同期並列ファンアウト（<code>Promise.all</code>）＋結果合成</td><td>1つの巨大プロンプトで直列に全観点処理</td></tr>
          </tbody>
        </table>

        <h2 class="section-heading"><span class="task-badge">Task 2.4</span> レート制限・高可用性・縮退設計</h2>
        <div class="diagram-card diagram-card--media">
          <button type="button" class="diagram-img-wrap" aria-label="図2.3 を拡大表示">
            <img class="diagram-img" src="assets/diagrams/p2-3-resilience-failover.webp" alt="本番レジリエンス＆高可用性スタック（429/529 ジッター付き指数バックオフ、クロスリージョンフェイルオーバー、縮退運転）" loading="lazy">
            <span class="diagram-zoom-pill">🔍 拡大</span>
          </button>
          <div class="diagram-caption">図2.3: 一時障害はバックオフ、リージョン障害はフェイルオーバー、全断時は縮退運転の3段階で SLA を守る。</div>
        </div>
        <p><strong>サーキットブレーカー（Circuit Breaker）</strong>を挟むことで、下流 API が継続障害を起こしている間に全ワーカーのスレッドがタイムアウト待ちで枯渇する「連鎖障害（Cascading Failure）」を防ぎ、即座にフォールバック経路へ切り替えられます。</p>
      `,
      right: `
        <h2 class="section-heading">実践コード: ジッター付きバックオフ＆フェイルオーバー制御</h2>
        <div class="code-block">
          <div class="code-header"><span>typescript — resilient_client.ts</span><button type="button" class="code-copy-btn">コピー</button></div>
          <pre><code>async function invokeWithResilience(req: ModelRequest) {
  const maxRetries = 3;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await primaryClient.messages.create(req);
    } catch (err: any) {
      const retryable = [429, 500, 503, 529].includes(err?.status);
      if (!retryable || attempt === maxRetries) break;
      const retryAfterMs = Number(err?.headers?.['retry-after'] || 0) * 1000;
      const base = Math.min(8000, 500 * 2 ** attempt);
      const jitter = Math.random() * base * 0.5;
      await sleep(Math.max(retryAfterMs, base + jitter));
    }
  }
  // Primary 連続失敗時はクロスリージョン予備基盤へフォールバック
  try {
    return await secondaryRegionClient.messages.create(req);
  } catch {
    // 最終防波堤：縮退モード（FAQキャッシュ／人間対応キューへ安全退避）
    return buildGracefulDegradationResponse(req);
  }
}</code></pre>
        </div>

        <h2 class="section-heading">レート制限（RPM / TPM / ITPM）の設計ポイント</h2>
        <ul>
          <li><strong>入力トークン制限（ITPM）の罠</strong>：リクエスト回数（RPM）に余裕があっても、長文コンテキストを同時送信すると入力トークン上限（ITPM）で 429 が発生します。Prompt Caching はキャッシュ読み取り分が ITPM 枠を圧迫しにくい点でも有効です。</li>
          <li><strong>優先度キュー（Priority Queuing）</strong>：対話ユーザー向けの同期リクエストと、裏側のバッチ処理で API クォータを分離し、バッチ処理が本番チャットを巻き込んで 429 を起こさないよう隔離します。</li>
        </ul>

        <div class="callout">
          <div class="callout-title">Exam Trap: 「キャッシュ」と「バッチ」の使い分け</div>
          <strong>Message Batches API</strong> は最大24時間かかる非同期処理のため、ユーザーが画面の前で待っているリクエストには使えません。対話画面のコスト＆速度改善には <strong>Prompt Caching ＋ モデルルーティング ＋ Streaming</strong> を選びます。
        </div>
      `
    },

    {
      id: 'd2-quiz',
      type: 'quiz',
      group: 'Domain 2: Solution Design & Architecture (17%)',
      title: 'Domain 2 章末シナリオ演習（3問）',
      pages: [11, 12],
      chapterTag: 'D2 Practice',
      domainColor: 'var(--d2-color)',
      domainSoft: 'var(--d2-soft)',
      introTitle: 'Domain 2 実戦演習（Solution Design）',
      introLead: '過剰複雑化を避けたパラダイム選定、冪等設計、レジリエンス構成の判断力を検証します。',
      quizzes: [
        {
          id: 'd2-q1',
          label: '問 2.1 [D2: パラダイム選定]',
          scenario: '毎日 5,000 件届く顧客メールを「請求・技術・解約・その他」の 4 カテゴリに分類し、カテゴリごとの定型テンプレートで下書きを作成する業務がある。手順は完全に固定されている。',
          question: '最も適切なアーキテクチャはどれか？',
          options: [
            'Coordinator と 4 つの自律サブエージェントによるマルチエージェントループ',
            '分類（構造化出力）→ カテゴリ別分岐（コード）→ 下書き生成の決定論的ワークフロー',
            'Computer Use エージェントにメールクライアント画面を操作させる構成',
            'Extended Thinking 最大設定の Opus で全メールを1つの巨大プロンプトで一括処理する'
          ],
          answer: 1,
          explanation: '手順が明確に固定されたルーティング＋定型生成タスクには、コスト・遅延・予測可能性・デバッグ容易性のすべてで決定論的ワークフロー（Routing パターン）が最適です。自律マルチエージェントや Computer Use は過剰複雑（Over-engineering）の典型例です。'
        },
        {
          id: 'd2-q2',
          label: '問 2.2 [D2: 冪等性]',
          scenario: '請求書処理エージェントが外部会計 API で支払登録を実行した直後にネットワークタイムアウトが発生し、エージェントが自動的に同じツールを再実行したところ二重支払が発生した。',
          question: '根本的な再発防止設計はどれか？',
          options: [
            'プロンプトに「同じ支払を2回行わないでください」と太字で書く',
            'ツール実行のリトライを全面禁止し、タイムアウト時はエラー終了する',
            '請求書ID由来の決定論的な冪等キー（Idempotency-Key）を外部 API に必須付与し、ステージ状態を永続化する',
            'モデルの temperature を 0 に固定する'
          ],
          answer: 2,
          explanation: 'ネットワークタイムアウトは「サーバー側で処理が成功したのに応答だけ失われた」状態で起きます。プロンプトや temperature では構造的に防げないため、請求書ID由来の決定論的冪等キーとステージ永続化で二重実行を防止します。'
        },
        {
          id: 'd2-q3',
          label: '問 2.3 [D2: レジリエンス]',
          scenario: 'ピーク時間帯に API の 429（Rate Limit）エラーが発生した際、全マイクロサービスが一斉に 0 秒待機で無限リトライを行い、障害が連鎖拡大した。',
          question: '正しい障害耐性パターンはどれか？',
          options: [
            'リトライ回数を 50 回に増やして成功するまで粘る',
            'Retry-After ヘッダ尊重＋ジッター付き指数バックオフ＋上限回数＋サーキットブレーカーと予備リージョン切替を実装する',
            '429 エラーを握り潰して空文字をユーザーに返す',
            '全トラフィックを同期 API から 24時間 SLA の Batches API へ即時切り替える'
          ],
          answer: 1,
          explanation: '待機なしの同時リトライはリトライストームを引き起こします。ジッター付き指数バックオフで再送時刻を分散させ、上限超過時はサーキットブレーカーで遮断しつつ予備リージョンや縮退経路へ切り替えるのが本番標準です。'
        }
      ]
    }
  ]
};
