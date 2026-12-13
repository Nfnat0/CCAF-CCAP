/* ==========================================================================
   CCAP (Claude Certified Architect – Professional) Complete Concept Mindmap
   Covers all 7 Domains, 28 Competency Statements, and 6 Enterprise Scenarios
   ========================================================================== */

window.MINDMAP_DATA = {
  code: 'CCAP / CCAR-P',
  title: 'CCAP 全概念インタラクティブ・マインドマップ',
  hubTitle: 'Claude Certified Architect — Professional',
  hubStats:
    '試験時間: 120分 / 全70問（採点60問）<br>合格基準: 720 / 1,000点<br>出題形式: エンタープライズ・シナリオ選択式<br>対象: 本番統合・評価・ガバナンス・ライフサイクル',
  scenarios: [
    { id: 'E1', short: 'E1: 全社RAG基盤' },
    { id: 'E2', short: 'E2: 金融・医療規制' },
    { id: 'E3', short: 'E3: マルチクラウド' },
    { id: 'E4', short: 'E4: 評価・コスト最適化' },
    { id: 'E5', short: 'E5: 組織Claude Code' },
    { id: 'E6', short: 'E6: モデル移行・障害' }
  ],
  domains: [
    {
      id: 'd1',
      code: 'Domain 1',
      weight: '19%',
      color: '#C15F3C',
      spreadId: 'd1-rag',
      title: 'Integration',
      summary: 'エンタープライズRAG、MCP統合、ネイティブツール、API/Bedrock/Vertex AI 展開設計',
      tasks: [
        {
          id: '1-1',
          title: 'エンタープライズ RAG パイプライン設計',
          spreadId: 'd1-rag',
          keywords: ['Chunking', 'Contextual Retrieval', 'Hybrid Search', 'BM25 + Vector', 'Reranking'],
          detail:
            '構造を意識したチャンキング・コンテキスト付与（Contextual Retrieval）・密ベクトル＋疎検索（BM25）のハイブリッド検索・リランカーの組み合わせで検索再現率と精度を最大化する。',
          trap: '固定文字数で機械的に分割し、ベクトル検索の Top-K だけで済ませると固有名詞・型番検索が破綻する。',
          scenarios: ['E1', 'E2']
        },
        {
          id: '1-2',
          title: '検索鮮度・ACL 権限フィルタリング・インデックス運用',
          spreadId: 'd1-rag',
          keywords: ['Pre-Retrieval ACL', 'Incremental Indexing', 'Metadata Filter', 'Staleness'],
          detail:
            'ドキュメントのアクセス権（ACL）は LLM 生成後ではなく検索クエリ段階（Pre-Retrieval）で強制フィルタリングし、増分インデックス更新でデータ鮮度を維持する。',
          trap: '全社ドキュメントを検索してプロンプトに入れ「権限のない情報は答えるな」と指示するのは致命的な情報漏洩リスク。',
          scenarios: ['E1', 'E2']
        },
        {
          id: '1-3',
          title: 'MCP トランスポート＆ファーストパーティツール統合',
          spreadId: 'd1-platforms',
          keywords: ['Streamable HTTP', 'stdio', 'OAuth 2.1', 'Code Execution', 'Web Search', 'Computer Use'],
          detail:
            'ローカルは stdio、リモート共有サーバーは Streamable HTTP ＋ OAuth 認証で接続。コード実行・Web検索・Computer Use などの組み込みツールをサンドボックス境界付きで使い分ける。',
          trap: 'リモート複数ユーザー向け MCP に単一共有 API キーやローカル stdio を流用してはならない。',
          scenarios: ['E1', 'E5']
        },
        {
          id: '1-4',
          title: 'マルチプラットフォーム展開（API / Bedrock / Vertex AI）',
          spreadId: 'd1-platforms',
          keywords: ['Anthropic API', 'Amazon Bedrock', 'Vertex AI', 'Data Residency', 'IAM / VPC'],
          detail:
            'データ所在地（リージョン固定）、既存 AWS/GCP の IAM・VPC・課金統合、最新機能へのアクセス速度、Provisioned Throughput 要件を比較して最適プラットフォームを選定する。',
          trap: '「常に Anthropic Direct API が最善」と決めつけず、データ主権・PrivateLink・既存クラウド契約を最優先で評価する。',
          scenarios: ['E2', 'E3']
        }
      ]
    },
    {
      id: 'd2',
      code: 'Domain 2',
      weight: '17%',
      color: '#3D637A',
      spreadId: 'd2-paradigms',
      title: 'Solution Design and Architecture',
      summary: '設計パラダイム選定、検証可能ステージ、レイテンシ/コスト/精度のトレードオフ設計',
      tasks: [
        {
          id: '2-1',
          title: '設計パラダイム選定（Workflow vs Autonomous Agent）',
          spreadId: 'd2-paradigms',
          keywords: ['Augmented LLM', 'Deterministic Workflow', 'Routing', 'Orchestrator-Workers', 'Simplicity First'],
          detail:
            'まず最小構成（単一LLM＋検索/ツール）と決定論的ワークフローを検討し、手順が事前に定義できない開放型課題にのみ自律エージェントループやマルチエージェントを採用する。',
          trap: '単純な分類や定型パイプラインに過剰な自律マルチエージェントを導入し、コスト・遅延・予測不能性を悪化させる。',
          scenarios: ['E1', 'E4']
        },
        {
          id: '2-2',
          title: '検証可能ステージと信頼できるハンドオフ設計',
          spreadId: 'd2-paradigms',
          keywords: ['Verifiable Checkpoints', 'Idempotency', 'Structured Contract', 'State Machine'],
          detail:
            '多段処理では各ステージ間にスキーマ契約・冪等キー・決定論的バリデーションを挟み、失敗時に途中のステージから安全に再実行できるステートマシンとして構築する。',
          trap: '外部決済やDB更新を冪等キーなしでリトライループに組み込むと二重実行事故を引き起こす。',
          scenarios: ['E2', 'E6']
        },
        {
          id: '2-3',
          title: 'レイテンシ・スループット・コスト・精度のトレードオフ',
          spreadId: 'd2-tradeoffs',
          keywords: ['TTFT', 'Streaming', 'Parallelism', 'Model Routing', 'Batch API'],
          detail:
            '対話画面は Streaming と TTFT（初回トークン到達時間）を最重視し、夜間大量処理は Message Batches API で50%削減、並列化で総レイテンシを圧縮する。',
          trap: '対話UXが求められる画面に同期的な直列マルチエージェントを置き、応答待ちでタイムアウトさせる。',
          scenarios: ['E3', 'E4']
        },
        {
          id: '2-4',
          title: '高可用性・レート制限対策・縮退アーキテクチャ',
          spreadId: 'd2-tradeoffs',
          keywords: ['Exponential Backoff', 'Cross-Region Failover', 'Circuit Breaker', 'Graceful Degradation'],
          detail:
            '429/529 に対してジッター付き指数バックオフ、クロスリージョン／マルチプロバイダフェイルオーバー、サーキットブレーカー、および軽量モデルへの縮退経路を設計する。',
          trap: '即時リトライを無制限に繰り返すリトライストームは、障害時のスロットリングをさらに悪化させる。',
          scenarios: ['E3', 'E6']
        }
      ]
    },
    {
      id: 'd3',
      code: 'Domain 3',
      weight: '16%',
      color: '#466D5E',
      spreadId: 'd3-evals',
      title: 'Evaluation, Testing, and Optimization',
      summary: 'ゴールデンデータセット、多層評価（Code/Model/Human）、ドリフト監視、コスト最適化',
      tasks: [
        {
          id: '3-1',
          title: 'ゴールデンデータセットとバランス評価スコアカード',
          spreadId: 'd3-evals',
          keywords: ['Golden Dataset', 'Stratified Cases', 'Adversarial Cases', 'Multi-Metric Scorecard'],
          detail:
            '本番分布を反映した正常系・境界ケース・敵対的入力を含むゴールデンセットを構築し、精度だけでなくレイテンシ・コスト・安全性・拒否率を総合スコアカードで評価する。',
          trap: '開発者の手元で数件の「うまくいく例」だけ確認して本番リリースする（Vibe-based Eval）。',
          scenarios: ['E4', 'E6']
        },
        {
          id: '3-2',
          title: 'Code / LLM-as-a-Judge / HITL 評価とバイアス対策',
          spreadId: 'd3-evals',
          keywords: ['Deterministic Grader', 'LLM-as-a-Judge', 'Position Bias', 'Verbosity Bias', 'Pairwise Calibration'],
          detail:
            '形式・数値は決定論的コード評価、意味品質はルーブリック付き LLM-as-a-Judge、重要領域は人間評価で較正する。位置バイアスや冗長性バイアスは入替テストと人間一致率で抑制する。',
          trap: '生成モデルと同じプロンプト基準で無較正の LLM-as-a-Judge を盲信すると、長文で自信満々な誤答を高評価してしまう。',
          scenarios: ['E4', 'E1']
        },
        {
          id: '3-3',
          title: '本番ドリフト監視・検索回帰・ハルシネーション診断',
          spreadId: 'd3-opt',
          keywords: ['Retrieval Recall@K', 'Faithfulness', 'Input Drift', 'Error Taxonomy', 'Traceability'],
          detail:
            '誤答を「検索失敗（コンテキスト不在）」と「生成失敗（コンテキスト無視・捏造）」に分離診断し、本番トレースのサンプリング評価で分布ドリフトを早期検知する。',
          trap: '検索（RAG）で関連文書を取れていないのに、プロンプト調整や上位モデル変更だけで解決しようとする。',
          scenarios: ['E1', 'E4', 'E6']
        },
        {
          id: '3-4',
          title: 'キャッシュ・モデル階層ルーティングによるコスト最適化',
          spreadId: 'd3-opt',
          keywords: ['Prompt Caching', 'Tiered Routing', 'Haiku -> Sonnet -> Opus', 'Token Budget'],
          detail:
            '分類・抽出・定型応答は軽量モデル（Haiku）へ振り分け、難問のみ Sonnet/Opus へ昇格させるカスケードルーティングと、プレフィックス固定の Prompt Caching で推論コストを大幅削減する。',
          trap: '動的タイムスタンプをシステムプロンプト先頭に入れてしまい、Prompt Cache ヒット率を0%にしてしまう。',
          scenarios: ['E4', 'E3']
        }
      ]
    },
    {
      id: 'd4',
      code: 'Domain 4',
      weight: '14%',
      color: '#A6732E',
      spreadId: 'd4-security',
      title: 'Governance, Safety, and Risk Management',
      summary: '多層ガードレール、プロンプトインジェクション対策、外部MCP監査、規制準拠設計',
      tasks: [
        {
          id: '4-1',
          title: '多層防御ガードレールと人間承認ゲートの配置',
          spreadId: 'd4-security',
          keywords: ['Defense-in-Depth', 'Input/Output Guardrails', 'Policy Gate', 'High-Impact Action'],
          detail:
            '入力フィルタ・ツール実行前フック（PreToolUse）・出力検査・人間承認ゲートを多層配置し、不可逆操作（送金・削除・外部送信）には決定論的承認を必須化する。',
          trap: 'システムプロンプトの「安全に振る舞ってください」という1文だけに依存した単一防御。',
          scenarios: ['E2', 'E5']
        },
        {
          id: '4-2',
          title: '間接プロンプトインジェクションとデータ漏洩防止',
          spreadId: 'd4-security',
          keywords: ['Indirect Prompt Injection', 'Data/Instruction Separation', 'Least Privilege', 'Egress Control'],
          detail:
            '外部Web・メール・RAG文書内の悪意ある命令を「信頼できないデータ」として扱い、最小権限ツールと出力先制御（Egress Control）で機密データの外部持ち出しを遮断する。',
          trap: '外部テキストを読むエージェントに未制限のメール送信・外部HTTP POSTツールを同時付与する（Lethal Trifecta）。',
          scenarios: ['E1', 'E2']
        },
        {
          id: '4-3',
          title: 'サードパーティ MCP サーバー＆Skills のサプライチェーン監査',
          spreadId: 'd4-security',
          keywords: ['Tool Poisoning', 'Rug Pull', 'Pinned Versions', 'Allowlist', 'Sandbox'],
          detail:
            '外部 MCP のツール説明文に悪意ある指示を仕込む Tool Poisoning や更新時の改ざん（Rug Pull）を防ぐため、バージョン固定・社内許可リスト・ネットワーク隔離サンドボックスを徹底する。',
          trap: '未検証の公開 MCP サーバーを本番資格情報付きで自動更新のまま接続する。',
          scenarios: ['E5', 'E2']
        },
        {
          id: '4-4',
          title: '規制準拠アーキテクチャ（GDPR / HIPAA / FedRAMP / ZDR）',
          spreadId: 'd4-compliance',
          keywords: ['Zero Data Retention', 'BAA', 'PII Redaction', 'Audit Trail', 'Right to Erasure'],
          detail:
            'Zero Data Retention（ZDR）・BAA 契約・PII マスキング・暗号化・改ざん不能な監査ログ・データ削除権（忘れられる権利）を技術的な証跡として実装する。',
          trap: 'コンプライアンス要件を契約書の確認だけで済ませ、ログやキャッシュへの PII 残存を放置する。',
          scenarios: ['E2', 'E3']
        }
      ]
    },
    {
      id: 'd5',
      code: 'Domain 5',
      weight: '14%',
      color: '#744E63',
      spreadId: 'd5-lifecycle',
      title: 'Stakeholder Communication & Lifecycle',
      summary: '経営層へのトレードオフ説明、5段階プロジェクトライフサイクル、モデル移行・廃止管理',
      tasks: [
        {
          id: '5-1',
          title: 'ステークホルダー合意形成と SLA・確率的制約の説明',
          spreadId: 'd5-lifecycle',
          keywords: ['Probabilistic SLA', 'ROI Alignment', 'Risk Appetite', 'Executive Framing'],
          detail:
            'AI システムは100%決定論的ではない前提を経営層へ明確に共有し、目標精度・コスト上限・人間レビュー率・業務 KPI のトレードオフを数値で合意する。',
          trap: '「AI で自動化すればミス0・人件費0になる」と過大期待を放置し、PoC 後に信頼を失う。',
          scenarios: ['E4', 'E2']
        },
        {
          id: '5-2',
          title: '5段階プロジェクトライフサイクル運用',
          spreadId: 'd5-lifecycle',
          keywords: ['Discovery', 'PoC & Eval', 'Shadow / Canary MVP', 'Steady-State Ops', 'Incident Recovery'],
          detail:
            '要件発見 → 評価基盤付き PoC → シャドー／カナリア段階展開 → 定常運用（監視・改善）→ インシデント復旧の5段階をゲート基準付きで推進する。',
          trap: 'シャドーテストやカナリア展開を飛ばし、全顧客トラフィックを一斉切替する。',
          scenarios: ['E6', 'E4']
        },
        {
          id: '5-3',
          title: 'モデルバージョン固定・非推奨（Deprecation）＆移行管理',
          spreadId: 'd5-lifecycle',
          keywords: ['Model Pinning', 'Regression Suite', 'Shadow Replay', 'Prompt Re-tuning'],
          detail:
            '本番では明示的スナップショットIDを固定し、新モデル移行時はゴールデンセット評価と本番トラフィックのシャドーリプレイで回帰・出力長・コスト変動を検証してから切り替える。',
          trap: 'エイリアス（latest）を本番直結させ、モデル更新に伴う出力フォーマット変化で下流パーサーを破壊する。',
          scenarios: ['E6', 'E3']
        },
        {
          id: '5-4',
          title: 'AI インシデント対応とロールバック手順',
          spreadId: 'd5-lifecycle',
          keywords: ['Kill Switch', 'Prompt Rollback', 'Postmortem', 'Eval Expansion'],
          detail:
            'プロンプト・ツール・モデル設定をバージョン管理し、異常検知時の即時ロールバック（Kill Switch）と、インシデント事例を即座に回帰評価セットへ追加する再発防止ループを確立する。',
          trap: 'インシデント修正を本番プロンプトの場当たり的な追記だけで済ませ、回帰テストを追加しない。',
          scenarios: ['E6', 'E2']
        }
      ]
    },
    {
      id: 'd6',
      code: 'Domain 6',
      weight: '13%',
      color: '#54627B',
      spreadId: 'd6-context',
      title: 'Claude Models, Prompting & Context Engineering',
      summary: 'モデル階層選定、高度プロンプト構造化、コンテキスト予算管理・圧縮・Prompt Caching',
      tasks: [
        {
          id: '6-1',
          title: 'ワークロード別モデル階層選定と Extended Thinking',
          spreadId: 'd6-context',
          keywords: ['Haiku', 'Sonnet', 'Opus', 'Extended Thinking', 'Thinking Budget'],
          detail:
            '高速分類・ルーティングは Haiku、コーディング・標準エージェントは Sonnet、高難度推論・アーキテクチャ設計は Opus ＋ Extended Thinking（トークン予算制御付き）を使い分ける。',
          trap: '全タスクに最上位モデル＋最大思考予算を固定適用し、遅延とコストを数倍に膨らませる。',
          scenarios: ['E4', 'E3']
        },
        {
          id: '6-2',
          title: 'モジュラープロンプト設計（XML・Few-Shot・Skills）',
          spreadId: 'd6-context',
          keywords: ['XML Delimiters', 'Few-Shot Calibration', 'Modular Templates', 'Progressive Disclosure'],
          detail:
            '役割・ルール・例示・データを XML タグで明確分離し、プロンプトをテンプレート資産としてバージョン管理。専門手順は Skills に分離して必要時のみ読み込む。',
          trap: '長大なモノリシック・プロンプトに矛盾した例外ルールを追記し続け、指示追従率を劣化させる。',
          scenarios: ['E4', 'E5']
        },
        {
          id: '6-3',
          title: 'コンテキストウィンドウ予算管理・圧縮・外部メモリ',
          spreadId: 'd6-context',
          keywords: ['Context Rot', 'Compaction', 'Tool Output Pruning', 'External Memory', 'Case Facts'],
          detail:
            'ツール出力の冗長部分を刈り込み、構造化状態（Case Facts / 外部メモリ）を保持しつつ古い履歴を計画的にコンパクションすることで Context Rot（長文劣化）を防ぐ。',
          trap: '200K/1M ウィンドウがあるからと全ツール生出力を無制限に積み上げ、注意分散とコスト爆発を招く。',
          scenarios: ['E1', 'E6']
        },
        {
          id: '6-4',
          title: 'Prompt Caching のプレフィックス安定設計',
          spreadId: 'd6-context',
          keywords: ['Prefix Stability', 'cache_control', 'TTL (5m / 1h)', 'Cache Hit Rate'],
          detail:
            'システム指示・ツール定義・静的知識を先頭に固定してキャッシュブレークポイントを設定し、ユーザー固有の動的情報を末尾に配置することで入力コスト最大90%削減と TTFT 短縮を実現する。',
          trap: 'ユーザーIDや現在時刻をキャッシュ対象プレフィックスより前に配置してキャッシュを毎回無効化する。',
          scenarios: ['E4', 'E1']
        }
      ]
    },
    {
      id: 'd7',
      code: 'Domain 7',
      weight: '7%',
      color: '#6B6A3A',
      spreadId: 'd7-enablement',
      title: 'Developer Productivity & Operational Enablement',
      summary: '組織規模の Claude Code 展開、Managed Settings、社内プラグイン＆権限ガバナンス',
      tasks: [
        {
          id: '7-1',
          title: 'エンジニアリング組織への Claude Code 標準展開',
          spreadId: 'd7-enablement',
          keywords: ['CLAUDE.md Standards', 'Onboarding', 'Shared Rules', 'Telemetry / Adoption'],
          detail:
            'リポジトリ共通の CLAUDE.md・.claude/rules/・ワークフロー規約を標準化し、利用状況メトリクス（PR品質・サイクルタイム・採用率）で全社展開の効果を可視化する。',
          trap: '個人任せの導入で設定が属人化し、チーム間でコード品質やセキュリティ基準がバラつく。',
          scenarios: ['E5']
        },
        {
          id: '7-2',
          title: 'Managed Settings によるエンタープライズ統制',
          spreadId: 'd7-enablement',
          keywords: ['managed-settings.json', 'Policy Enforcement', 'Deny Rules', 'Immutable Baseline'],
          detail:
            '組織管理の Managed Settings で危険コマンド禁止・許可MCPサーバー限定・テレメトリ送信先・認証方式を全開発端末へ強制適用し、ローカル設定での上書きを防止する。',
          trap: 'セキュリティ禁止事項をローカルの .claude/settings.local.json だけに任せ、個人が容易に無効化できる状態にする。',
          scenarios: ['E5', 'E2']
        },
        {
          id: '7-3',
          title: '社内カスタムプラグイン＆プライベートマーケットプレイス',
          spreadId: 'd7-enablement',
          keywords: ['Internal Plugins', 'Custom Marketplace', 'Versioned Skills', 'Hooks Distribution'],
          detail:
            '社内標準の Skills・Slash Commands・MCP設定・Hooks をプラグインとしてパッケージ化し、審査済みプライベートマーケットプレイス経由で全チームへ安全に配布・更新する。',
          trap: '各リポジトリにプロンプトやフックスクリプトを手動コピーしてメンテナンス不能にする。',
          scenarios: ['E5']
        },
        {
          id: '7-4',
          title: '権限境界・サンドボックス・CI/CD 運用ガバナンス',
          spreadId: 'd7-enablement',
          keywords: ['Permission Boundaries', 'OS Sandbox', 'Headless CI', 'Cost Guardrails'],
          detail:
            'ファイルシステム／ネットワークサンドボックス、ツール別許可リスト、CI ヘッドレス実行時の最大ターン数・コスト上限（--max-turns / budget）を組み合わせて安全な自律開発を実現する。',
          trap: 'CI や開発端末で --dangerously-skip-permissions を無隔離環境のまま常時有効化する。',
          scenarios: ['E5', 'E2']
        }
      ]
    }
  ]
};
