/* ==========================================================================
   CCAP Editorial Diagrams Library (All 18 Figures)
   Theme-adaptive HTML/CSS diagrams selectable via Aa -> 図解スタイル
   ========================================================================== */

window.EDITORIAL_DIAGRAMS = {
  'p1-1-enterprise-rag': `
    <div class="ed-diagram" role="img" aria-label="本番エンタープライズ RAG パイプライン">
      <div class="ed-title"><span>本番エンタープライズ RAG パイプライン</span><span class="ed-subtitle">Hybrid Retrieval + Rerank</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">1. 索引化</span>
          <div class="ed-node-title">構造チャンク＋文脈付与</div>
          <div class="ed-note">各チャンクに文書全体の要約文脈を付与（Contextual Retrieval）</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">2. 並列検索</span>
          <div class="ed-node-title">Vector ＋ BM25</div>
          <div class="ed-note">意味検索と完全一致を RRF で統合し Top-50 取得</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">3. 精査</span>
          <div class="ed-node-title">Reranker → Top-K</div>
          <div class="ed-note">関連度を再採点し厳選チャンクのみ Claude へ投入</div>
        </div>
      </div>
    </div>`,

  'p1-2-pre-retrieval-acl': `
    <div class="ed-diagram" role="img" aria-label="検索前ACLフィルタリングと生成後プロンプトフィルタの比較">
      <div class="ed-title"><span>アクセス制御（ACL）の適用位置</span><span class="ed-subtitle">Pre-Retrieval Enforcement</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">✓ 採用：Pre-Retrieval ACL</span>
          <div class="ed-code">WHERE acl_groups && user.groups
  AND tenant_id = :tenant</div>
          <div class="ed-note">検索エンジン層で権限外文書を除外。モデルに機密文書が一切渡らない。</div>
        </div>
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">✕ 罠：Post-Retrieval 指示</span>
          <div class="ed-code">「権限外の情報は回答に含めるな」</div>
          <div class="ed-note">プロンプトインジェクションや要約漏れで機密が流出する致命的欠陥。</div>
        </div>
      </div>
    </div>`,

  'p1-3-enterprise-mcp': `
    <div class="ed-diagram" role="img" aria-label="ローカルMCPのstdioと共有Streamable HTTP＋OAuth 2.1の比較">
      <div class="ed-title"><span>MCP トランスポート＆認証設計</span><span class="ed-subtitle">Local vs. Enterprise Remote</span></div>
      <div class="ed-grid-2">
        <div class="ed-card">
          <span class="ed-badge ed-badge--dark">ローカル実行：stdio</span>
          <div class="ed-note">開発者端末上の CLI / IDE 向け。標準入出力で軽量・低遅延だが、複数ユーザー共有・中央監査・スケーリングには不向き。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">共有本番：Streamable HTTP</span>
          <div class="ed-note"><strong>OAuth 2.1 / ユーザー委譲トークン</strong>で呼び出し元権限を継承。LB・WAF・中央監査ログ・レート制御に対応。</div>
        </div>
      </div>
    </div>`,

  'p1-4-platform-selection': `
    <div class="ed-diagram" role="img" aria-label="Anthropic Direct API、Amazon Bedrock、Vertex AI の選定軸比較">
      <div class="ed-title"><span>マルチプラットフォーム選定マトリクス</span><span class="ed-subtitle">Platform Selection Criteria</span></div>
      <div class="ed-grid-3">
        <div class="ed-card ed-card--accent">
          <span class="ed-badge ed-badge--accent">Anthropic API</span>
          <div class="ed-note">最新モデル・機能（Batches/Beta）の最速提供。クラウド非依存・シンプルな直接課金。</div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">Amazon Bedrock</span>
          <div class="ed-note">AWS IAM / PrivateLink / KMS / CloudTrail 統合。AWS 予算枠・Provisioned Throughput 対応。</div>
        </div>
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">Vertex AI</span>
          <div class="ed-note">GCP IAM / VPC Service Controls / BigQuery 連携。データレジデンシと GCP 統制に最適。</div>
        </div>
      </div>
    </div>`,

  'p2-1-simplicity-spectrum': `
    <div class="ed-diagram" role="img" aria-label="複雑度スペクトラム（Simplicity First）">
      <div class="ed-title"><span>複雑度スペクトラム（上から順に検討）</span><span class="ed-subtitle">Simplicity First Principle</span></div>
      <div class="ed-layers">
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">1. Augmented LLM</div>
          <div class="ed-layer-path">単一呼び出し＋検索/ツール/構造化出力</div>
          <span class="ed-pill">低コスト・最速</span>
        </div>
        <div class="ed-layer" data-tone="slate">
          <div class="ed-layer-name">2. Workflow</div>
          <div class="ed-layer-path">コード定義の固定手順（Routing / Chain / Parallel）</div>
          <span class="ed-pill">予測可能・高再現</span>
        </div>
        <div class="ed-layer" data-tone="amber">
          <div class="ed-layer-name">3. Autonomous Agent</div>
          <div class="ed-layer-path">手順が事前不定な開放型タスクの自律ループ</div>
          <span class="ed-pill">柔軟・高コスト</span>
        </div>
        <div class="ed-layer" data-tone="dark">
          <div class="ed-layer-name">4. Multi-Agent</div>
          <div class="ed-layer-path">大規模並列調査や責務分離が不可欠な場合のみ</div>
          <span class="ed-pill">最終手段</span>
        </div>
      </div>
    </div>`,

  'p2-2-checkpointed-idempotency': `
    <div class="ed-diagram" role="img" aria-label="検証可能ステートマシン＆冪等ハンドオフ">
      <div class="ed-title"><span>検証可能ステートマシン＆冪等ハンドオフ</span><span class="ed-subtitle">Checkpointed Execution</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">Stage 1</span>
          <div class="ed-node-title">抽出・分類</div>
          <div class="ed-note">JSON Schema 検証＋チェックポイント保存</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">Stage 2</span>
          <div class="ed-node-title">業務ルール検証</div>
          <div class="ed-note">決定論的コード検査＋必要時 HITL 承認</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">Stage 3</span>
          <div class="ed-node-title">外部システム実行</div>
          <div class="ed-note"><code>idempotency_key</code> 付与で二重実行防止</div>
        </div>
      </div>
    </div>`,

  'p2-3-resilience-failover': `
    <div class="ed-diagram" role="img" aria-label="本番レジリエンス（高可用性）スタック">
      <div class="ed-title"><span>本番レジリエンス（高可用性）スタック</span><span class="ed-subtitle">Resilience &amp; Failover</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">429 / 529</span>
          <div class="ed-node-title">Jitter 指数バックオフ</div>
          <div class="ed-note"><code>Retry-After</code> 尊重＋リトライストーム防止</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">障害持続時</span>
          <div class="ed-node-title">フェイルオーバー</div>
          <div class="ed-note">別リージョン / 予備プロバイダへ切替</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">最終防波堤</span>
          <div class="ed-node-title">縮退運転</div>
          <div class="ed-note">軽量モデル・キャッシュ応答・人間キューへ</div>
        </div>
      </div>
    </div>`,

  'p3-1-eval-scorecard': `
    <div class="ed-diagram" role="img" aria-label="ゴールデン評価セット × 4軸スコアカード">
      <div class="ed-title"><span>ゴールデン評価セット × 4軸スコアカード</span><span class="ed-subtitle">Balanced Evaluation Framework</span></div>
      <div class="ed-grid-2">
        <div class="ed-card">
          <span class="ed-badge ed-badge--dark">Golden Dataset 構成</span>
          <div class="ed-note">① <strong>本番層化サンプル</strong>（出現比率を反映）<br>② <strong>境界・欠損ケース</strong>（情報不足・null）<br>③ <strong>敵対的ケース</strong>（インジェクション・ACL）<br>④ <strong>過去インシデント回帰ケース</strong></div>
        </div>
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">Balanced Scorecard</span>
          <div class="ed-note">① <strong>品質</strong>（正確性・忠実度・スキーマ）<br>② <strong>安全性</strong>（適切拒否率・PII漏洩 0件）<br>③ <strong>性能</strong>（TTFT / p95 レイテンシ）<br>④ <strong>経済性</strong>（1タスクあたり単価）</div>
        </div>
      </div>
    </div>`,

  'p3-2-eval-pyramid': `
    <div class="ed-diagram" role="img" aria-label="3層評価ピラミッド">
      <div class="ed-title"><span>3層評価ピラミッド（安価・高速な層を優先）</span><span class="ed-subtitle">Code → Model → Human</span></div>
      <div class="ed-layers">
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">1. Code Grader</div>
          <div class="ed-layer-path">JSON検証・正規表現・数値一致・単体テスト実行</div>
          <span class="ed-pill">決定論・無料</span>
        </div>
        <div class="ed-layer" data-tone="amber">
          <div class="ed-layer-name">2. LLM-as-a-Judge</div>
          <div class="ed-layer-path">明示ルーブリック＋根拠引用付きの自動採点</div>
          <span class="ed-pill">大規模・要較正</span>
        </div>
        <div class="ed-layer" data-tone="dark">
          <div class="ed-layer-name">3. Human / SME</div>
          <div class="ed-layer-path">専門家レビューで Judge の一致率（Cohen's κ / F1）を較正</div>
          <span class="ed-pill">真値基準</span>
        </div>
      </div>
    </div>`,

  'p3-3-retrieval-vs-generation': `
    <div class="ed-diagram" role="img" aria-label="ハルシネーション＆精度劣化の切り分け診断">
      <div class="ed-title"><span>ハルシネーション＆精度劣化の切り分け診断</span><span class="ed-subtitle">Retrieval vs. Generation Diagnosis</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">原因 A：検索失敗（Context Recall 不足）</span>
          <div class="ed-note">正解の根拠文書が Top-K に含まれていない。<br><strong>処方：</strong>チャンキング・BM25併用・Reranker・インデックス鮮度を改修。</div>
        </div>
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">原因 B：生成失敗（Faithfulness 低下）</span>
          <div class="ed-note">根拠文書は渡っているのに無視・飛躍・捏造した。<br><strong>処方：</strong>引用強制・Nullable設計・コンテキスト整理・モデル改修。</div>
        </div>
      </div>
    </div>`,

  'p3-4-tiered-routing': `
    <div class="ed-diagram" role="img" aria-label="モデル階層ルーティング">
      <div class="ed-title"><span>モデル階層ルーティング（Tiered Model Routing）</span><span class="ed-subtitle">Optimize Cost Without Losing Quality</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">Tier 1: Haiku</span>
          <div class="ed-node-title">分類・定型・抽出</div>
          <div class="ed-note">全リクエストの 60〜70% を超低コスト・超低遅延で処理</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">Tier 2: Sonnet</span>
          <div class="ed-node-title">標準推論・コード</div>
          <div class="ed-note">複雑なツール連携・多段ワークフローの中核</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-flow-node--dark">
          <span class="ed-badge ed-badge--warn">Tier 3: Opus</span>
          <div class="ed-node-title">高難度設計・監査</div>
          <div class="ed-note">曖昧な重要判断や上位エスカレーションのみ</div>
        </div>
      </div>
    </div>`,

  'p4-1-defense-in-depth': `
    <div class="ed-diagram" role="img" aria-label="エンタープライズ多層防御アーキテクチャ">
      <div class="ed-title"><span>エンタープライズ多層防御アーキテクチャ</span><span class="ed-subtitle">Defense-in-Depth Stack</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">Layer 1</span>
          <div class="ed-node-title">入力境界</div>
          <div class="ed-note">PII 検出・入力長制限・XML データ区切り</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--accent">
          <span class="ed-badge ed-badge--accent">Layer 2</span>
          <div class="ed-node-title">実行前ゲート</div>
          <div class="ed-note">PreToolUse＋最小権限＋不可逆操作の人間承認</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">Layer 3</span>
          <div class="ed-node-title">出力・監査</div>
          <div class="ed-note">出力検査・Egress制限・改ざん不能監査ログ</div>
        </div>
      </div>
    </div>`,

  'p4-2-lethal-trifecta': `
    <div class="ed-diagram" role="img" aria-label="エージェント固有の2大脅威と統制">
      <div class="ed-title"><span>エージェント固有の2大脅威と統制</span><span class="ed-subtitle">Indirect Injection &amp; Supply Chain</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--bad">
          <span class="ed-badge ed-badge--bad">脅威1：間接インジェクション</span>
          <div class="ed-note">外部Web/メール内の隠し命令で機密を外部送信させる。<br><strong>対策：</strong>権限分離（Lethal Trifecta 解体）・Egress 許可リスト・承認ゲート。</div>
        </div>
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">脅威2：MCP Tool Poisoning</span>
          <div class="ed-note">外部 MCP のツール説明文に悪意ある指示を混入・更新改ざん（Rug Pull）。<br><strong>対策：</strong>バージョン/ハッシュ固定・社内審査済許可リスト・隔離実行。</div>
        </div>
      </div>
    </div>`,

  'p5-1-ai-lifecycle': `
    <div class="ed-diagram" role="img" aria-label="エンタープライズ AI 5段階ライフサイクル">
      <div class="ed-title"><span>エンタープライズ AI 5段階ライフサイクル</span><span class="ed-subtitle">Gated Rollout Lifecycle</span></div>
      <div class="ed-layers">
        <div class="ed-layer" data-tone="slate">
          <div class="ed-layer-name">1. Discovery</div>
          <div class="ed-layer-path">業務 KPI・リスク許容度・確率的 SLA の事前合意</div>
          <span class="ed-pill">期待値調整</span>
        </div>
        <div class="ed-layer" data-tone="amber">
          <div class="ed-layer-name">2. PoC &amp; Eval</div>
          <div class="ed-layer-path">ゴールデンセット構築・目標スコアカード達成検証</div>
          <span class="ed-pill">定量ゲート</span>
        </div>
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">3. MVP Rollout</div>
          <div class="ed-layer-path">Shadow 実行 → 5% Canary → 段階拡大（即時切戻可）</div>
          <span class="ed-pill">段階展開</span>
        </div>
        <div class="ed-layer" data-tone="dark">
          <div class="ed-layer-name">4. Steady-State</div>
          <div class="ed-layer-path">ドリフト監視・コスト追跡・定期サンプリング監査</div>
          <span class="ed-pill">継続改善</span>
        </div>
        <div class="ed-layer">
          <div class="ed-layer-name">5. Incident Ops</div>
          <div class="ed-layer-path">Kill Switch 即時切戻 → 原因分析 → 回帰テスト追加</div>
          <span class="ed-pill">再発防止</span>
        </div>
      </div>
    </div>`,

  'p5-2-model-migration': `
    <div class="ed-diagram" role="img" aria-label="安全なモデル世代交代（Model Migration）">
      <div class="ed-title"><span>安全なモデル世代交代（Model Migration）</span><span class="ed-subtitle">Pinned Snapshot → Shadow Replay → Canary</span></div>
      <div class="ed-flow">
        <div class="ed-flow-node">
          <span class="ed-badge ed-badge--dark">1. 固定</span>
          <div class="ed-node-title">Snapshot 固定</div>
          <div class="ed-note">本番は明示ID固定（<code>latest</code> 禁止）</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--warn">
          <span class="ed-badge ed-badge--warn">2. 検証</span>
          <div class="ed-node-title">Eval ＋ Shadow</div>
          <div class="ed-note">新モデルで出力長・形式・コスト差分を比較</div>
        </div>
        <div class="ed-flow-arrow">→</div>
        <div class="ed-flow-node ed-card--good">
          <span class="ed-badge ed-badge--good">3. 移行</span>
          <div class="ed-node-title">Canary 切替</div>
          <div class="ed-note">プロンプト微調整後に段階展開＋即時切戻準備</div>
        </div>
      </div>
    </div>`,

  'p6-1-prompt-caching': `
    <div class="ed-diagram" role="img" aria-label="Prompt Caching 最適配置">
      <div class="ed-title"><span>Prompt Caching 最適配置（上から順に固定 → 動的）</span><span class="ed-subtitle">Maximize Cache Hit Rate</span></div>
      <div class="ed-layers">
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">1. Tools 定義</div>
          <div class="ed-layer-path">安定したツールスキーマ群（配列順も完全固定）</div>
          <span class="ed-pill">Cache 対象</span>
        </div>
        <div class="ed-layer" data-tone="sage">
          <div class="ed-layer-name">2. System / 知識</div>
          <div class="ed-layer-path">共通ルール・社内規定・Few-Shot 例（XML分離）</div>
          <span class="ed-pill">cache_control</span>
        </div>
        <div class="ed-layer" data-tone="amber">
          <div class="ed-layer-name">3. 動的コンテキスト</div>
          <div class="ed-layer-path">現在時刻・ユーザーID・RAG検索結果・質問</div>
          <span class="ed-pill">毎回変化（末尾）</span>
        </div>
      </div>
    </div>`,

  'p7-1-enterprise-enablement': `
    <div class="ed-diagram" role="img" aria-label="組織展開ガバナンス構成">
      <div class="ed-title"><span>組織展開ガバナンス構成</span><span class="ed-subtitle">Enterprise Claude Code Enablement</span></div>
      <div class="ed-grid-2">
        <div class="ed-card ed-card--good">
          <span class="ed-badge ed-badge--good">Managed Settings</span>
          <div class="ed-note">MDM 等で組織配布する強制設定。危険コマンド拒否・許可 MCP 限定・バイパス禁止をローカル設定で上書き不可に固定。</div>
        </div>
        <div class="ed-card ed-card--accent">
          <span class="ed-badge ed-badge--accent">社内プラグイン基盤</span>
          <div class="ed-note">Skills・Slash Commands・Hooks・MCP をバージョン管理し、審査済みプライベートマーケットプレイスで全チームへ一括配布。</div>
        </div>
        <div class="ed-card ed-card--warn">
          <span class="ed-badge ed-badge--warn">権限境界＆サンドボックス</span>
          <div class="ed-note">OS 隔離＋ツール許可リスト＋CI ヘッドレス実行時の <code>--max-turns</code> / コスト上限で安全運用。</div>
        </div>
        <div class="ed-card">
          <span class="ed-badge ed-badge--dark">効果測定（Telemetry）</span>
          <div class="ed-note">PR リードタイム・レビュー指摘率・テスト通過率・利用率を追跡し、現場の阻害要因を継続改善。</div>
        </div>
      </div>
    </div>`,

  'p8-1-enterprise-scenarios': `
    <div class="ed-diagram" role="img" aria-label="6大エンタープライズシナリオ × 必出構成">
      <div class="ed-title"><span>6大エンタープライズシナリオ × 必出構成</span><span class="ed-subtitle">Cross-Domain Synthesis</span></div>
      <div class="ed-matrix">
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E1: 全社 RAG 基盤</span><span class="ed-badge ed-badge--accent">D1+D3</span></div>
          <div class="ed-scenario-pattern">ハイブリッド検索＋Rerank＋Pre-Retrieval ACL＋増分更新</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E2: 金融・医療規制</span><span class="ed-badge ed-badge--warn">D1+D4</span></div>
          <div class="ed-scenario-pattern">Bedrock/Vertex 閉域＋BAA/ZDR＋PII仮名化＋削除TTL</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E3: マルチクラウド高可用</span><span class="ed-badge ed-badge--good">D1+D2</span></div>
          <div class="ed-scenario-pattern">抽象化層＋Jitterバックオフ＋クロスリージョン切替＋縮退</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E4: 評価＆コスト最適化</span><span class="ed-badge ed-badge--good">D3+D6</span></div>
          <div class="ed-scenario-pattern">Prompt Caching 安定化＋Batches API＋較正済 Judge＋階層ルーティング</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E5: 組織 Claude Code</span><span class="ed-badge ed-badge--accent">D4+D7</span></div>
          <div class="ed-scenario-pattern">Managed Settings＋社内プラグイン市場＋OAuth MCP＋CI上限</div>
        </div>
        <div class="ed-scenario">
          <div class="ed-scenario-head"><span>E6: モデル移行・障害復旧</span><span class="ed-badge ed-badge--warn">D2+D5</span></div>
          <div class="ed-scenario-pattern">Snapshot固定＋Shadow Replay＋Canary＋Kill Switch＋Eval追加</div>
        </div>
      </div>
    </div>`
};
