/* ==========================================================================
   CCAF (Claude Certified Architect – Foundations) Complete Concept Mindmap
   Covers all 5 Domains, 30 Task Statements, and 6 Official Scenarios
   ========================================================================== */

window.MINDMAP_DATA = {
  code: 'CCAF / CCAR-F',
  title: 'CCAF 全概念インタラクティブ・マインドマップ',
  hubTitle: 'Claude Certified Architect — Foundations',
  hubStats:
    '試験時間: 120分 / 全60問<br>合格基準: 720 / 1,000点<br>出題形式: 6シナリオ×選択式<br>対象: API・Agent SDK・Claude Code・MCP',
  scenarios: [
    { id: 'S1', short: 'S1: サポート解決' },
    { id: 'S2', short: 'S2: コード生成' },
    { id: 'S3', short: 'S3: マルチ調査' },
    { id: 'S4', short: 'S4: 開発生産性' },
    { id: 'S5', short: 'S5: CI/CD' },
    { id: 'S6', short: 'S6: 構造化抽出' }
  ],
  domains: [
    {
      id: 'd1',
      code: 'Domain 1',
      weight: '27%',
      color: '#C15F3C',
      spreadId: 'd1-loops',
      title: 'Agentic Architecture & Orchestration',
      summary: '自律エージェントループ、Hub-and-Spoke協調、Hooks制御、セッション管理の設計',
      tasks: [
        {
          id: '1-1',
          title: 'Agentic Loop 設計と stop_reason 制御',
          spreadId: 'd1-loops',
          keywords: ['stop_reason', 'tool_use', 'end_turn', 'max_tokens', 'Iteration Limit'],
          detail:
            'モデルの自然言語テキストを正規表現等で解析するのではなく、API レスポンスの stop_reason === "tool_use" でツール実行を継続し、"end_turn" でループを終了する決定論的制御を行う。',
          trap: 'テキスト内の「完了しました」や任意の回数上限だけで終了判定するのはアンチパターン。',
          scenarios: ['S1', 'S3', 'S4']
        },
        {
          id: '1-2',
          title: 'Hub-and-Spoke マルチエージェント協調',
          spreadId: 'd1-loops',
          keywords: ['Coordinator', 'Subagent', 'Hub-and-Spoke', 'Semantic Decomposition'],
          detail:
            'Coordinator（ハブ）がタスクを意味論的に分解し、専門 Subagent（スポーク）へ並列委譲・結果統合する。単一エージェントで責務過多になる前に役割を分離する。',
          trap: 'サブエージェント同士を直接メッシュ通信させたり、単純なキーワード分割だけで委譲しない。',
          scenarios: ['S3', 'S1']
        },
        {
          id: '1-3',
          title: 'Agent SDK の Task ツールとコンテキスト分離',
          spreadId: 'd1-subagents',
          keywords: ['Agent SDK', 'Task Tool', 'Isolated Context', 'Explicit Handoff'],
          detail:
            'サブエージェントは親の会話履歴を自動継承しない（コンテキスト分離）。必要な事実・制約・期待スキーマのみをプロンプト引数として明示的に渡すことでトークン肥大と汚染を防ぐ。',
          trap: '「親の会話履歴をすべてサブエージェントに自動共有する」は誤り。最小限の明示的コンテキストを渡す。',
          scenarios: ['S3', 'S4']
        },
        {
          id: '1-4',
          title: '決定論的ワークフローと構造化ハンドオフ',
          spreadId: 'd1-subagents',
          keywords: ['Deterministic Flow', 'Structured Handoff', 'State Machine', 'Schema'],
          detail:
            'エージェント間や処理ステップ間の受け渡しを自由記述ではなく JSON 等の構造化データで定義し、次工程の入力バリデーションと監査可能性を担保する。',
          trap: '重要な業務ルール（返金上限など）をプロンプトの「お願い」だけで守らせようとする。',
          scenarios: ['S1', 'S3', 'S6']
        },
        {
          id: '1-5',
          title: 'Agent SDK Hooks による実行インターセプト',
          spreadId: 'd1-hooks',
          keywords: ['PreToolUse', 'PostToolUse', 'Deterministic Guardrail', 'Policy Enforcement'],
          detail:
            'PreToolUse フックで金額上限・権限・危険コマンドを実行前にコードで検証してブロックし、PostToolUse フックで出力のサニタイズや監査ログ記録を行う。',
          trap: 'セキュリティやコンプライアンス要件をシステムプロンプトのみに依存しない。必ず Hooks で決定論的に強制する。',
          scenarios: ['S1', 'S5']
        },
        {
          id: '1-6',
          title: '複雑なマルチステップタスクの適切な分解',
          spreadId: 'd1-hooks',
          keywords: ['Task Decomposition', 'Fan-out / Fan-in', 'Parallel Execution', 'Scope'],
          detail:
            '独立性の高いサブタスクは並列実行（Fan-out）し、依存関係がある処理は明示的なステップ順序で直列化する。各ステップの責務を小さく保つ。',
          trap: 'すべての工程を1つの巨大プロンプト・単一ターンに押し込み、精度と追跡性を落とす。',
          scenarios: ['S3', 'S2']
        },
        {
          id: '1-7',
          title: 'セッション状態管理（Resume & Forking）',
          spreadId: 'd1-hooks',
          keywords: ['Session Resume', 'Session Fork', 'Checkpointing', 'Branch Exploration'],
          detail:
            '長時間タスクの中断・再開（Resume）や、ある時点の状態から複数アプローチを比較検証する分岐（Forking）を活用し、状態を壊さずに探索する。',
          trap: '元のコンテキストを上書きして試行錯誤し、失敗した変更履歴でコンテキストを汚染してしまう。',
          scenarios: ['S2', 'S4']
        }
      ]
    },
    {
      id: 'd2',
      code: 'Domain 2',
      weight: '18%',
      color: '#3D637A',
      spreadId: 'd2-tools',
      title: 'Tool Design & MCP Integration',
      summary: 'ツール定義の明確化、MCP 構造化エラー、tool_choice 制御、組み込みツール選定',
      tasks: [
        {
          id: '2-1',
          title: 'ツールインターフェース設計と重複排除',
          spreadId: 'd2-tools',
          keywords: ['Tool Description', 'Input Schema', 'De-overlapping', 'Misrouting'],
          detail:
            'ツールの用途・前提条件・戻り値形式・使わないべきケースを description に明記し、似た役割のツールを統合または明確に境界分けして誤選択（Misrouting）を防ぐ。',
          trap: '似た名前のツールを大量に登録すると、モデルが誤ったツールを呼び出す確率が急増する。',
          scenarios: ['S1', 'S4']
        },
        {
          id: '2-2',
          title: 'MCP 構造化エラー応答と isError 制御',
          spreadId: 'd2-tools',
          keywords: ['isError: true', 'Transient vs Permanent', 'Recovery Hint', 'Error Category'],
          detail:
            'ツール失敗時は isError: true とともにエラー種別（一時的障害・入力不備・権限不足・データ不在）と回復アクションを構造化して返し、エージェントに適切な再試行やエスカレーションを判断させる。',
          trap: '例外でプロセスを落とす、または曖昧な「Error occurred」だけを返すと無限リトライや誤判断を招く。',
          scenarios: ['S1', 'S3', 'S4']
        },
        {
          id: '2-3',
          title: 'ツール配分と tool_choice モード制御',
          spreadId: 'd2-mcp',
          keywords: ['tool_choice: auto', 'tool_choice: any', 'tool_choice: tool', 'Least Privilege'],
          detail:
            '各エージェントには最小限のツール（4〜5個程度が目安）のみを配分。通常は auto、必ずいずれかのツールを使わせたい場合は any、特定スキーマ抽出を強制したい場合は tool を指定する。',
          trap: '全エージェントに全ツールを渡す（トークン浪費＋誤呼び出し）や、不要な強制ツール指定。',
          scenarios: ['S4', 'S6', 'S1']
        },
        {
          id: '2-4',
          title: 'MCP サーバー統合と .mcp.json スコープ',
          spreadId: 'd2-mcp',
          keywords: ['Model Context Protocol', '.mcp.json', 'Tools / Resources / Prompts', 'Env Vars'],
          detail:
            'プロジェクト共有の .mcp.json で MCP サーバーを宣言し、秘密情報は環境変数参照で分離する。データ取得（Resources）・実行（Tools）・定型（Prompts）の役割を区別する。',
          trap: '.mcp.json に API キーやシークレットをハードコードして Git にコミットしてしまう。',
          scenarios: ['S4', 'S2', 'S5']
        },
        {
          id: '2-5',
          title: '組み込みツールの安全な選定と適用',
          spreadId: 'd2-mcp',
          keywords: ['Read', 'Edit', 'Write', 'Grep', 'Glob', 'Bash Sandbox'],
          detail:
            'ファイル探索には Glob/Grep、部分修正には Edit、新規作成には Write を使い、汎用的な Bash の乱用を避ける。読み取り専用エージェントには書き込み・実行権限を付与しない。',
          trap: 'Grep/Read で済む探索に無制限の Bash ツールを許可してセキュリティリスクを高める。',
          scenarios: ['S2', 'S4', 'S5']
        }
      ]
    },
    {
      id: 'd3',
      code: 'Domain 3',
      weight: '20%',
      color: '#466D5E',
      spreadId: 'd3-config',
      title: 'Claude Code Configuration & Workflows',
      summary: 'CLAUDE.md 階層設計、カスタムコマンド/スキル、Plan Mode、CI/CD ヘッドレス自動化',
      tasks: [
        {
          id: '3-1',
          title: 'CLAUDE.md の階層構造とモジュール化',
          spreadId: 'd3-config',
          keywords: ['User ~/.claude/', 'Project CLAUDE.md', 'Subdirectory', '@import'],
          detail:
            'チーム共有規約はリポジトリ直下の CLAUDE.md（Git管理）、個人設定は ~/.claude/CLAUDE.md、サブシステム固有規約は配下ディレクトリに配置し、簡潔かつモジュール化して運用する。',
          trap: '個人用の好みやローカル環境パスをチーム共有 CLAUDE.md に書く、または肥大化させて無視される。',
          scenarios: ['S2', 'S5']
        },
        {
          id: '3-2',
          title: 'カスタム Slash Commands と Agent Skills',
          spreadId: 'd3-config',
          keywords: ['.claude/commands/', '.claude/skills/', 'SKILL.md', 'On-demand Loading'],
          detail:
            '繰り返し行う定型作業は .claude/commands/ のスラッシュコマンド化、特定領域の専門手順は Skills として分離し、必要な時だけ読み込ませることでベースコンテキストを軽量に保つ。',
          trap: '稀にしか使わない手順まですべて CLAUDE.md に直書きして毎ターンコンテキストを消費する。',
          scenarios: ['S2', 'S4']
        },
        {
          id: '3-3',
          title: 'パス条件付きルール（.claude/rules/ & Glob）',
          spreadId: 'd3-config',
          keywords: ['.claude/rules/', 'YAML Frontmatter', 'paths / globs', 'Scoped Rules'],
          detail:
            '.claude/rules/ 配下の Markdown に YAML frontmatter で glob パターンを指定し、特定ディレクトリや拡張子（例: src/api/**/*.ts）を編集する時だけ厳密なルールを適用する。',
          trap: 'バックエンド専用ルールとフロントエンド専用ルールを無差別に全ファイルへ適用して矛盾を起こす。',
          scenarios: ['S2']
        },
        {
          id: '3-4',
          title: 'Plan Mode と直接実行の使い分け',
          spreadId: 'd3-workflow',
          keywords: ['Plan Mode', 'Direct Execution', 'Blast Radius', 'Architecture Change'],
          detail:
            '複数ファイルに跨る大規模リファクタリングや設計判断を伴う高リスク作業では Plan Mode で事前合意を取り、単一ファイルの軽微な修正や明白なバグ修正は直接実行で効率化する。',
          trap: '影響範囲が大きい変更をいきなり編集開始する／逆に1行修正で毎回重い計画フェーズを挟む。',
          scenarios: ['S2', 'S4']
        },
        {
          id: '3-5',
          title: 'TDD・反復リファインメントワークフロー',
          spreadId: 'd3-workflow',
          keywords: ['TDD Loop', 'Verify with Tests', 'Iterative Fix', 'Feedback Cycle'],
          detail:
            '先に失敗するテストを書かせる→実装→テスト実行→エラー出力を元に修正、という検証可能な反復ループを回すことで、コード品質と自己修正精度を劇的に高める。',
          trap: 'テストや型チェックを実行させずに一度の出力をそのまま信頼してマージする。',
          scenarios: ['S2', 'S5']
        },
        {
          id: '3-6',
          title: 'CI/CD パイプライン統合（Headless & JSON）',
          spreadId: 'd3-workflow',
          keywords: ['claude -p', '--output-format json', 'Exit Code', 'allowedTools / deny'],
          detail:
            'GitHub Actions 等の非対話環境では claude -p "prompt" --output-format json を使用し、終了コードと JSON 出力で自動判定する。無人実行のため権限・deny リストを厳格に絞る。',
          trap: 'CI 環境で対話モードを起動してハングさせる、または --dangerously-skip-permissions を無制限に使う。',
          scenarios: ['S5']
        }
      ]
    },
    {
      id: 'd4',
      code: 'Domain 4',
      weight: '20%',
      color: '#A6732E',
      spreadId: 'd4-prompts',
      title: 'Prompt Engineering & Structured Output',
      summary: '明示的基準、Few-Shot、JSON Schema 強制、バリデーションループ、Batch API、独立レビュー',
      tasks: [
        {
          id: '4-1',
          title: '明示的基準・カテゴリ定義による偽陽性削減',
          spreadId: 'd4-prompts',
          keywords: ['Explicit Criteria', 'Severity Rubric', 'False Positives', 'XML Tags'],
          detail:
            '「バグを見つけて」のような曖昧指示ではなく、重大度基準・除外対象（スタイルの好み等）・出力条件を XML タグ等で明確化し、ノイズ（False Positives）を抑えて適合率を高める。',
          trap: '抽象的な「高品質にレビューして」プロンプトで大量の低価値指摘が発生し開発者が無視する。',
          scenarios: ['S5', 'S6', 'S1']
        },
        {
          id: '4-2',
          title: 'エッジケースを制する Few-Shot プロンプティング',
          spreadId: 'd4-prompts',
          keywords: ['Few-Shot Examples', 'Edge Cases', 'Boundary Conditions', 'Format Consistency'],
          detail:
            '典型例だけでなく、判断に迷いやすい境界ケース・欠損データ・例外パターンの入出力ペアを 2〜5 件示すことで、長大なルール説明よりも高い一貫性を得る。',
          trap: '簡単すぎる正常系サンプルだけを並べ、本番の例外フォーマットで出力が崩れる。',
          scenarios: ['S6', 'S5']
        },
        {
          id: '4-3',
          title: 'Tool Use + Strict JSON Schema & Nullable 設計',
          spreadId: 'd4-prompts',
          keywords: ['JSON Schema', 'Nullable Fields', 'Forced Tool Choice', 'Shape vs Truth'],
          detail:
            'tool_choice でスキーマ出力を強制し、文書内に存在しない情報は null を許可する（["string", "null"]）ことで捏造（ハルシネーション）を防ぐ。スキーマは「構造」を保証するが「事実性」は保証しない。',
          trap: '全フィールドを必須（non-nullable）にしてしまい、欠損値に対してモデルが推測値を捏造する。',
          scenarios: ['S6']
        },
        {
          id: '4-4',
          title: 'バリデーション＆フィードバック付きリトライループ',
          spreadId: 'd4-batch',
          keywords: ['Validation Loop', 'Retry with Feedback', 'Semantic Checks', 'Max Retries'],
          detail:
            'スキーマ検証に加えて業務ロジック検証（合計金額の検算、日付整合性等）をコードで行い、失敗時は具体的なエラー箇所をフィードバックして再生成させる。上限回数後はエスカレーション。',
          trap: 'JSON パース成功＝抽出成功とみなす、またはエラー理由を伝えずに同じプロンプトを再送する。',
          scenarios: ['S6']
        },
        {
          id: '4-5',
          title: 'Message Batches API による非同期大量処理',
          spreadId: 'd4-batch',
          keywords: ['Message Batches API', '50% Cost Reduction', '24h SLA', 'custom_id'],
          detail:
            'リアルタイム応答が不要な大量ドキュメント抽出・夜間コード監査・一括評価には Message Batches API を使い、コスト 50% 削減とレート制限回避を実現する。custom_id で結果を突き合わせる。',
          trap: 'インタラクティブなチャットや即時レスポンス必須のサポート画面に Batches API を採用する。',
          scenarios: ['S6', 'S5']
        },
        {
          id: '4-6',
          title: 'マルチインスタンス・マルチパス独立レビュー',
          spreadId: 'd4-batch',
          keywords: ['Independent Instance', 'Multi-Pass Review', 'Self-Evaluation Blind Spot', 'Fresh Context'],
          detail:
            'コードや回答を生成した同一会話内で「自分で確認して」と頼むと自己正当化バイアス（盲点）が働く。別インスタンス（新規コンテキスト）で独立レビューし、専門観点ごとにパスを分ける。',
          trap: '同一セッションの末尾で「ミスがないか自己チェックして」と聞いて品質保証を完了とする。',
          scenarios: ['S5', 'S2', 'S3']
        }
      ]
    },
    {
      id: 'd5',
      code: 'Domain 5',
      weight: '15%',
      color: '#744E63',
      spreadId: 'd5-context',
      title: 'Context Management & Reliability',
      summary: '長文劣化対策、エスカレーション基準、エラー伝播、大規模探索、HITL較正、出典帰属',
      tasks: [
        {
          id: '5-1',
          title: '長会話コンテキスト管理と Case Facts ブロック',
          spreadId: 'd5-context',
          keywords: ['Lost-in-the-Middle', 'Case Facts Block', 'Summarization Loss', 'Prompt Caching'],
          detail:
            '長い対話で中盤の重要事実（顧客ID・金額・規約）が埋もれる現象や要約時の情報欠落を防ぐため、構造化された Case Facts ブロックを常にコンテキスト先頭・末尾付近に維持し、静的領域をキャッシュする。',
          trap: '古い履歴を雑な自由要約に圧縮して注文番号や重要制約を消失させてしまう。',
          scenarios: ['S1', 'S3']
        },
        {
          id: '5-2',
          title: '自己申告確信度に頼らないエスカレーション設計',
          spreadId: 'd5-context',
          keywords: ['Explicit Escalation Rules', 'Ambiguity Handling', 'No Self-Reported Confidence'],
          detail:
            'LLM の「自信度 90% です」という自己申告は較正されておらず信頼できない。ポリシー境界・金額閾値・情報不足・顧客の明示的要求といった客観的ルールでエスカレーションを発火させる。',
          trap: '「自信が 80% 未満なら人間に引き継いで」とモデル自身の主観スコアに依存する。',
          scenarios: ['S1', 'S6']
        },
        {
          id: '5-3',
          title: 'マルチエージェント間の構造化エラー伝播',
          spreadId: 'd5-context',
          keywords: ['Error Propagation', 'Graceful Degradation', 'Partial Results', 'Fault Tolerance'],
          detail:
            '一部サブエージェントや外部ソースが失敗しても全体をクラッシュさせず、失敗理由・影響範囲・取得済み部分結果を構造化して Coordinator へ返し、縮退運転または代替検索を行う。',
          trap: 'サブエージェントのエラーを握りつぶして「問題なし」と返す、または1箇所の失敗で全調査を破棄する。',
          scenarios: ['S3', 'S1']
        },
        {
          id: '5-4',
          title: '大規模コードベース探索の分割パス戦略',
          spreadId: 'd5-reliability',
          keywords: ['Focused Passes', 'Scratchpad', 'Grep-first Discovery', 'Context Budget'],
          detail:
            'リポジトリ全体を丸ごとコンテキストに詰め込まず、Grep/Glob で対象を絞り込み、モジュール単位の分割パス＋構造化スクラッチパッドへ知見を書き出しながら段階的に探索する。',
          trap: '巨大なソースファイルを無選別に全読み込みし、コンテキスト溢れと推論精度低下を招く。',
          scenarios: ['S4', 'S2', 'S5']
        },
        {
          id: '5-5',
          title: 'HITL 検証チェックポイントと閾値較正',
          spreadId: 'd5-reliability',
          keywords: ['Human-in-the-Loop', 'Threshold Calibration', 'Stratified Sampling', 'Eval Set'],
          detail:
            '高リスク処理や自動抽出結果に対し、ラベル付き評価セットで適合率・再現率を実測してルーティング閾値を較正し、層化サンプリングで継続的に品質監査する。',
          trap: '勘で決めた閾値を本番投入し、運用後のドリフトや特定ドキュメント種別の精度低下を見逃す。',
          scenarios: ['S6', 'S1']
        },
        {
          id: '5-6',
          title: '情報の出典帰属（Provenance）と矛盾情報処理',
          spreadId: 'd5-reliability',
          keywords: ['Provenance', 'Source Attribution', 'Timestamps', 'Conflicting Claims'],
          detail:
            '複数ソースを統合する際、各主張にソースURL・ドキュメントID・取得日時（Timestamp）を紐づけて保持する。ソース間で矛盾がある場合は勝手に一方を選ばず、両論と鮮度を明示する。',
          trap: '統合レポート生成時に出典リンクや日付を落とし、矛盾する数値を無断で平均化・丸め込む。',
          scenarios: ['S3', 'S6']
        }
      ]
    }
  ]
};
