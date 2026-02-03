# Technical Constraints

## Technology Stack

### Required Technologies

- **ローコード基盤**: Dify（AI workflow）、Make / n8n（自動化・連携）
- **生成AI**: Genspark（情報収集）、Google NotebookLM（分析・生成）
- **配信**: LINE Messaging API、各SNS API
- **ダッシュボード**: Webベース（具体的なフレームワークは設計フェーズで決定）

### Design Principle

- 専門家への依存を最小化するローコード/ノーコード優先設計
- 既存SaaS/PaaSの活用を優先し、カスタム開発を最小化
- 500万円の予算内で最大の効果を実現するコスト効率重視の設計

## Infrastructure Constraints

- **Deployment**: クラウド環境（具体的なプロバイダーは設計フェーズで決定）
- **Region**: 日本国内のデータセンターを利用
- 東京都のセキュリティ指針に準拠したインフラ構成

## Integration Constraints

### External APIs

| API | 制約事項 |
|-----|----------|
| X (Twitter) API | レート制限あり（プランに依存） |
| Instagram Graph API | ビジネスアカウント必須 |
| 人流データAPI | プロバイダー選定が必要（Agoop、KDDI Location Analyzer等） |
| 気象データAPI | 気象庁データまたはOpenWeatherMap等 |
| LINE Messaging API | メッセージ数に応じた課金 |

## Data Constraints

- 個人を特定するデータ（個人の位置情報、個人のSNSアカウント情報等）は取り扱わない
- 統計データ（エリア単位の推定人数、発話量の集計値等）のみを使用
- データ保持期間: 契約期間（～令和9年3月31日）+東京都の指針に従った期間

## Out of Scope

以下は本プロジェクトのスコープ外です：

- 個人を特定する位置情報の取得・分析
- リアルタイムカメラ映像による混雑検知（画像解析）
- 観光客向けの専用モバイルアプリ開発（既存LINE/Webチャネルを活用）
- 交通機関（電車・バス）の運行データとの連携
- 多言語対応における日/英/中/韓以外の言語
- クーポン・インセンティブ施策の発行・管理機能（決済連携を含む）
- Phase 3以降の他自治体への実際の展開作業（横展開用ドキュメントの作成まで）

## Open Questions

| ID | Question | Decision Needed By | Owner |
|----|----------|-------------------|-------|
| Q-1 | モデル地域（3カ所程度）の選定基準と候補は？ | Phase 1完了時 | 東京都 |
| Q-2 | 人流データプロバイダーの選定 | Phase 1 | 受託事業者 |
| Q-3 | 公募詳細仕様書に記載のKPI具体値の確認 | 入札前 | 受託事業者 |
| Q-4 | LINE公式アカウントは新規開設か既存利用か？ | Phase 1 | 東京都 |
| Q-5 | 気象データソースの選定 | Phase 1 | 受託事業者 |

## Risks & Mitigation

| Risk | Impact | Probability | Mitigation Strategy |
|------|--------|-------------|-------------------|
| SNS APIの仕様変更・利用制限強化 | High | Medium | 複数データソースの併用、代替API（Bluesky等）の調査 |
| 人流データの精度が不十分 | High | Medium | 複数プロバイダーのデータを突合、現地調査との補正 |
| 職員のITリテラシー不足で自走運用が困難 | Medium | High | 段階的な研修プログラム、直感的なUI設計、動画マニュアル |
| 生成AIのハルシネーション（誤情報生成） | High | Medium | 職員による確認必須フロー、ファクトチェック機能の実装 |
| 500万円の予算超過 | High | Medium | ローコードツール活用による開発コスト圧縮、SaaS優先 |

## 次のセクション

[← Non-Functional Requirements](/spec/non-functional-requirements) | [Development Roadmap →](/spec/development-roadmap)
