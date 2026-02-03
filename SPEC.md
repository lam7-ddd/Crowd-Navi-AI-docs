# Requirements Specification: AI混雑予兆検知・分散支援プラットフォーム

## Document Information

- **Project Name:** Crowd-Navi-AI（AI混雑予兆検知・分散支援プラットフォーム）
- **Version:** 1.1.0
- **Date:** 2026-02-03
- **Author:** IPD事業チーム
- **Stakeholders:** 東京都（発注者）、受託事業者（開発・運用）、モデル地域の自治体職員
- **Status:** Draft
- **Budget:** 事業委託予算500万円

---

## Executive Summary

本プロジェクトは、東京都「令和8年度AIを活用した混雑等未然防止事業」（事業委託予算500万円）として、観光地の混雑をAIで予測し、自治体職員が専門家に依存せず自走して混雑分散施策を実行できるローコードプラットフォームを構築する。SNS発話量・人流データ・気象データを統合解析し、混雑予兆を検知、分散誘導コンテンツの自動生成と複数チャネルでの情報配信を行う。

---

## Business Context

### Background

東京都の観光地では、特定の時間帯・イベント時に過度な混雑が発生し、観光体験の低下、安全上のリスク、地域住民への影響が課題となっている。従来の対策は現場判断に依存しており、データに基づく予測・対応が不十分であった。本事業は、AIとローコードツールを活用し、自治体職員が持続的に運用できる仕組みを構築することで、混雑の未然防止と観光資源の分散活用を実現する。

### Business Goals

- Goal 1: モデル地域（3カ所程度）において、混雑ピーク時の人流を分散させ、観光体験を向上させる
- Goal 2: 自治体職員がノーコード/ローコードツールで自走運用できる体制を確立する
- Goal 3: 他の自治体・地域への横展開が可能な汎用的なシステムモデルを構築する
- Goal 4: 情報配信による分散誘導で、周辺地域への回遊を促進する

### Success Metrics

> NOTE: 具体的なKPI数値は東京都の公募詳細仕様書（別途配布）に準拠する。以下は想定指標。

| Metric | Current Baseline | Target | Measurement Method |
|--------|------------------|--------|-------------------|
| 混雑ピーク時の人流分散率 | 未計測 | 公募要件に準拠 | GPS人流データの前後比較 |
| 混雑予兆検知の精度 | N/A | 公募要件に準拠 | 予測値と実測値の乖離率 |
| 分散誘導コンテンツの配信到達率 | N/A | 公募要件に準拠 | 配信数に対する閲覧数の割合 |
| 職員の自走運用率 | 0% | 100%（Phase 3完了時） | 専門家介入なしの運用日数比率 |
| 横展開可能性 | N/A | 3地域以上 | APIキー差し替えのみで稼働する地域数 |

### Target Users

**Primary Users:**
- **Persona 1:** 自治体職員（観光担当）
  - Demographics: 30-50代、ITリテラシーは一般レベル、ノーコードツール経験は限定的
  - Pain Points: 混雑状況のリアルタイム把握が困難、施策の効果測定が手作業、専門家不在で運用できない
  - Goals: データに基づく混雑予測、施策の迅速な実行、運用の自走化

- **Persona 2:** 受託事業者（開発・運用支援）
  - Demographics: ITエンジニア、データサイエンティスト
  - Pain Points: 自治体ごとのカスタマイズコスト、引き継ぎの難しさ
  - Goals: 汎用的なシステム設計、効率的な横展開、運用マニュアルの整備

**Secondary Users:**
- **Persona 3:** 観光客（国内客・訪日客）
  - Demographics: 全年齢層、多言語対応が必要（日本語、英語、中国語、韓国語等）
  - Pain Points: 混雑による待ち時間、穴場スポットの情報不足
  - Goals: 快適な観光体験、混雑回避、穴場スポットの発見

---

## User Stories

### Epic 1: 混雑予兆検知

- **US-1:** As a 自治体職員, I want 混雑が発生する前にアラートを受け取りたい, so that 事前に分散施策を準備・実行できる
  - **Acceptance Criteria:**
    - [ ] 混雑予兆レベル（5段階）が算出され、閾値超過時にLINE/Slackで通知される
    - [ ] 通知にはレベル、対象エリア、予測混雑時間帯、推奨アクションが含まれる
    - [ ] 過去データとの照合結果が確認できる
  - **Priority:** Must Have

- **US-2:** As a 自治体職員, I want SNS発話量・人流データ・気象データを統合的に確認したい, so that 混雑予兆の根拠を理解して適切な判断ができる
  - **Acceptance Criteria:**
    - [ ] ダッシュボード上でSNS発話量、人流データ、気象データが時系列で表示される
    - [ ] データソースごとの混雑予兆への寄与度が可視化される
  - **Priority:** Should Have

### Epic 2: 施策生成・配信

- **US-3:** As a 自治体職員, I want 混雑レベルに応じた分散誘導テキストを自動生成したい, so that 素早くターゲットに合わせた情報を配信できる
  - **Acceptance Criteria:**
    - [ ] 混雑レベルに連動してターゲット層（訪日客/国内客）別の多言語テキストが生成される
    - [ ] 生成テキストを職員が確認・編集してから配信できる
    - [ ] プロンプト（指示文）をノーコード画面で職員が修正できる
  - **Priority:** Must Have

- **US-4:** As a 観光客, I want 混雑を避けて快適に観光したい, so that 限られた時間を有効活用できる
  - **Acceptance Criteria:**
    - [ ] LINE/SNS/Web等の複数チャネルで分散誘導情報を受け取れる
    - [ ] 穴場スポットや代替ルートが具体的に提示される
    - [ ] 多言語（日本語、英語、中国語、韓国語）で情報が提供される
  - **Priority:** Must Have

### Epic 3: 効果測定

- **US-5:** As a 自治体職員, I want 施策の効果をグラフで確認したい, so that 次の施策に活かせる
  - **Acceptance Criteria:**
    - [ ] 施策実施前後の人流変化がグラフ化される
    - [ ] 配信到達率等の施策KPIが表示される
    - [ ] レポートをPDFまたはCSVでエクスポートできる
  - **Priority:** Must Have

- **US-6:** As a 東京都担当者, I want 事業全体の成果を報告書として出力したい, so that 事業評価と横展開の判断材料にできる
  - **Acceptance Criteria:**
    - [ ] モデル地域ごとの成果サマリーが自動生成される
    - [ ] 公募要件で定められたKPIの達成状況が集計される
  - **Priority:** Should Have

---

## Functional Requirements

### Core Features

**FR-01: 混雑予兆アラート**
- **Description:** SNS発話量、GPS人流データ、気象データを統合解析し、混雑予兆を5段階で判定。閾値超過時に職員へリアルタイム通知する。
- **User Interaction:** 職員はLINE/Slackでアラート通知を受信。ダッシュボードで詳細を確認。
- **Business Rules:**
  - Rule 1: 混雑予兆レベルは5段階（1:平常、2:やや混雑、3:混雑、4:非常に混雑、5:危険水準）
  - Rule 2: レベル3以上で職員に自動通知
  - Rule 3: 過去の同曜日・同時間帯・同イベントデータとの比較を必須とする
- **Inputs:** SNS発話量（X/Instagram）、GPS人流データ、気象データ（気温・天候・降水確率）、イベントカレンダー
- **Outputs:** 混雑予兆レベル（1-5）、対象エリア、予測混雑時間帯、推奨アクション
- **Validation Rules:** データソースが1つでも取得不可の場合、その旨をアラートに明記する
- **Priority:** Must Have

**FR-02: コンテンツ自動生成**
- **Description:** 生成AI（Genspark/Google NotebookLM）を用いて、混雑レベルとターゲット層に応じた多言語の分散誘導テキストを自動生成する。
- **User Interaction:** 職員がノーコード画面でプロンプトを編集→生成→確認→配信の流れ
- **Business Rules:**
  - Rule 1: ターゲット層（訪日客/国内客）と言語（日/英/中/韓）に応じたテキストを生成
  - Rule 2: 穴場スポットと代替ルートの推薦を含む
  - Rule 3: 職員の確認・承認なしに自動配信しない（人間のチェックを必須とする）
- **Inputs:** 混雑予兆レベル、対象エリア情報、周辺スポットデータ、プロンプトテンプレート
- **Outputs:** 多言語の分散誘導テキスト、穴場スポット推薦リスト、代替ルート情報
- **Validation Rules:** 生成テキストが不適切な内容を含まないことを確認するフィルタリングを実装
- **Priority:** Must Have

**FR-03: 効果測定ダッシュボード**
- **Description:** 施策実施前後の人流変化をグラフ化し、各種KPIを可視化するダッシュボード。
- **User Interaction:** 職員がWebブラウザでダッシュボードにアクセス、期間・地域を選択して表示
- **Business Rules:**
  - Rule 1: 施策実施前後の比較表示を標準とする
  - Rule 2: モデル地域ごとの横比較が可能
  - Rule 3: レポートのPDF/CSVエクスポートに対応
- **Inputs:** 人流データ（施策前後）、配信到達データ、SNS発話量の変化
- **Outputs:** 時系列グラフ、KPIサマリー、比較レポート、エクスポートファイル
- **Validation Rules:** データが不十分な期間はグラフ上に明示する
- **Priority:** Must Have

### Data Management

**FR-04: データ収集・統合**
- **Description:** 複数のデータソース（SNS、人流、気象）を定期的に収集し、統合データベースに格納する。
- **Data Models:**
  - SNS発話データ（タイムスタンプ、地域、発話量、キーワード）
  - 人流データ（タイムスタンプ、地域、推定人数、移動方向）
  - 気象データ（タイムスタンプ、地域、気温、天候、降水確率）
  - 施策ログ（施策ID、実行日時、対象エリア、内容、効果指標）
- **CRUD Operations:** 収集データは追記のみ（更新・削除なし）。施策データはCRUD対応。
- **Data Retention:** 事業期間中（契約確定日～令和9年3月31日）のデータを保持。事業終了後の保持期間は東京都の指針に従う。
- **Priority:** Must Have

### Integration Requirements

**FR-05: SNSデータAPI連携**
- **Description:** X（旧Twitter）およびInstagramのAPI経由で、対象地域に関する発話データを取得する。
- **Data Exchange:** APIからJSON形式で発話量・キーワードデータを受信
- **Frequency:** 15分～1時間間隔（混雑予兆レベルに応じて動的調整）
- **Error Handling:** API制限到達時はリトライ+代替データソースへのフォールバック
- **Priority:** Must Have

**FR-06: 人流データAPI連携**
- **Description:** GPSベースの人流データプロバイダーとAPI連携し、対象エリアの推定人数を取得する。
- **Data Exchange:** APIからJSON形式で地域別の推定人数データを受信
- **Frequency:** リアルタイム～15分間隔
- **Error Handling:** データ取得失敗時は直近の有効データを表示し、ステータスに「推定値」と明記
- **Priority:** Must Have

**FR-07: LINE/SNS/Web配信連携**
- **Description:** 自治体LINE公式アカウント、SNS（X/Instagram）、Webポータルへの分散誘導情報の配信。
- **Data Exchange:** 生成済みテキストをLINE Messaging API、SNS API、Webフロントエンドへ送信
- **Frequency:** 職員の承認後、即時配信
- **Error Handling:** 配信失敗時は職員に通知し、再送オプションを提示
- **Priority:** Must Have

**FR-08: Genspark連携（情報収集）**
- **Description:** Gensparkを活用し、観光地情報、穴場スポット、イベント情報等のリサーチデータを収集する。
- **Data Exchange:** Gensparkの検索・情報収集機能を通じて、構造化データを取得
- **Frequency:** 日次バッチ+オンデマンド
- **Error Handling:** 取得失敗時は前回取得データを継続利用
- **Priority:** Should Have

**FR-09: Google NotebookLM連携（分析・生成）**
- **Description:** Google NotebookLMを活用し、収集データの分析支援とコンテンツ生成を行う。
- **Data Exchange:** 収集データをインプットとし、分析結果・生成テキストをアウトプット
- **Frequency:** 混雑予兆検知時+職員の手動トリガー
- **Error Handling:** 生成失敗時は代替プロンプトで再試行
- **Priority:** Should Have

### Error Handling & Edge Cases

**FR-10: データソース障害時の縮退運転**
- **Condition:** SNS API、人流データAPI、気象データAPIのいずれかが取得不可
- **Expected Behavior:** 取得可能なデータソースのみで予兆判定を継続（精度低下を明示）
- **User Feedback:** ダッシュボード上に「一部データソース取得不可」のバナーを表示
- **Recovery:** API復旧後、自動的に通常モードに復帰
- **Priority:** Must Have

---

## Non-Functional Requirements

### Performance

**NFR-01: Response Time**
- ダッシュボードの画面表示は3秒以内
- 混雑予兆アラートは検知から通知まで5分以内
- コンテンツ生成は30秒以内

**NFR-02: Throughput**
- 同時アクセス: 職員向けダッシュボードは50人同時アクセスに対応
- 配信: LINE/SNSへの一斉配信は10,000件/分以上

**NFR-03: Scalability**
- モデル地域3カ所→都内全域への拡張を想定した設計
- データ量は年間50%増加を見込む

### Security

**NFR-04: データ保護**
- 個人を特定しない統計データのみを取り扱う
- 東京都のセキュリティ指針に準拠
- 通信はすべてTLS 1.2以上で暗号化
- APIキー等の認証情報は環境変数で管理（ハードコード禁止）

**NFR-05: 認証・認可**
- 職員向けダッシュボードは認証必須（ID/パスワード+多要素認証推奨）
- ロールベースアクセス制御（管理者、一般職員、閲覧のみ）

**NFR-06: 監査**
- すべての操作ログ（ログイン、施策実行、コンテンツ配信等）を記録
- ログ保持期間は事業期間+1年

### Reliability

**NFR-07: Availability**
- システム稼働率: 99.5%以上（計画メンテナンス除く）
- 計画メンテナンスは深夜帯（2:00-5:00）に実施

**NFR-08: Disaster Recovery**
- RTO（復旧時間目標）: 4時間以内
- RPO（復旧ポイント目標）: 1時間以内
- 日次バックアップを実施

### Usability

**NFR-09: 自走可能性（最重要）**
- 職員がノーコード画面（Dify）でプロンプト（指示文）を修正できる構成
- 操作マニュアルを整備し、研修なしでも基本操作が可能
- 専門家への問い合わせなしに日常運用が完結する

**NFR-10: 多言語対応**
- 観光客向けコンテンツ: 日本語、英語、中国語（簡体字）、韓国語
- 職員向けダッシュボード: 日本語のみ

**NFR-11: レスポンシブ対応**
- 職員向けダッシュボード: PC（Chrome最新版）を主対象、タブレット対応
- 観光客向けコンテンツ: モバイルファースト

### Maintainability

**NFR-12: 拡張性**
- 他の自治体・地域へAPIキーの差し替えのみで展開可能な汎用設計
- モジュール間は疎結合とし、個別のモジュール更新が他に影響しない構成
- ローコードツール（Dify、Make/n8n）を基盤とし、コード変更なしで設定変更が可能

**NFR-13: 監視・ログ**
- 各モジュールのヘルスチェック機能を実装
- エラー発生時は職員にSlack/LINEで自動通知
- パフォーマンスメトリクスの収集と可視化

### Cost

**NFR-14: 予算制約**
- 事業委託予算は500万円（システム構築・運用・人件費等すべて含む）
- 外部API利用料、クラウドインフラ費用を予算内に収める設計
- ローコード/ノーコードツールの活用により開発コストを最小化

---

## Technical Constraints

### Technology Stack

**Required Technologies:**
- ローコード基盤: Dify（AI workflow）、Make / n8n（自動化・連携）
- 生成AI: Genspark（情報収集）、Google NotebookLM（分析・生成）
- 配信: LINE Messaging API、各SNS API
- ダッシュボード: Webベース（具体的なフレームワークは設計フェーズで決定）

**Design Principle:**
- 専門家への依存を最小化するローコード/ノーコード優先設計
- 既存SaaS/PaaSの活用を優先し、カスタム開発を最小化
- 500万円の予算内で最大の効果を実現するコスト効率重視の設計

### Infrastructure Constraints

- Deployment: クラウド環境（具体的なプロバイダーは設計フェーズで決定）
- Region: 日本国内のデータセンターを利用
- 東京都のセキュリティ指針に準拠したインフラ構成

### Integration Constraints

**External APIs:**
- X (Twitter) API: レート制限あり（プランに依存）
- Instagram Graph API: ビジネスアカウント必須
- 人流データAPI: プロバイダー選定が必要（Agoop、KDDI Location Analyzer等）
- 気象データAPI: 気象庁データまたはOpenWeatherMap等
- LINE Messaging API: メッセージ数に応じた課金

### Data Constraints

- 個人を特定するデータ（個人の位置情報、個人のSNSアカウント情報等）は取り扱わない
- 統計データ（エリア単位の推定人数、発話量の集計値等）のみを使用
- データ保持期間: 契約期間（～令和9年3月31日）+東京都の指針に従った期間

---

## Out of Scope

- 個人を特定する位置情報の取得・分析
- リアルタイムカメラ映像による混雑検知（画像解析）
- 観光客向けの専用モバイルアプリ開発（既存LINE/Webチャネルを活用）
- 交通機関（電車・バス）の運行データとの連携
- 多言語対応における日/英/中/韓以外の言語
- クーポン・インセンティブ施策の発行・管理機能（決済連携を含む）
- Phase 3以降の他自治体への実際の展開作業（横展開用ドキュメントの作成まで）

---

## Open Questions

| ID | Question | Proposed Options | Decision Needed By | Owner | Status |
|----|----------|------------------|-------------------|-------|--------|
| Q-1 | モデル地域（3カ所程度）の選定基準と候補は？ | Phase 1でSNSデータ分析により決定 | Phase 1完了時 | 東京都 | Open |
| Q-2 | 人流データプロバイダーの選定（Agoop、KDDI等） | コスト・精度・API仕様を比較検討 | Phase 1 | 受託事業者 | Open |
| Q-3 | 公募詳細仕様書に記載のKPI具体値の確認 | 仕様書入手後に本SPECに反映 | 入札前 | 受託事業者 | Open |
| Q-4 | LINE公式アカウントは新規開設か既存利用か？ | 各モデル地域の既存アカウント有無を調査 | Phase 1 | 東京都 | Open |
| Q-5 | 気象データソースの選定（気象庁API vs 商用API） | 精度・コスト・更新頻度を比較 | Phase 1 | 受託事業者 | Open |
| Q-6 | GensparkとGoogle NotebookLMの具体的な連携方式 | API連携 / 手動インポート / Difyワークフロー経由 | Phase 2開始前 | 受託事業者 | Open |
| Q-7 | ダッシュボードの技術選定（SaaS vs カスタム開発） | Metabase / Grafana / カスタムWebアプリ | Phase 2開始前 | 受託事業者 | Open |

---

## Assumptions & Dependencies

### Assumptions

- Assumption 1: モデル地域の自治体がLINE公式アカウントを保有または新規開設に協力する
- Assumption 2: SNS（X/Instagram）のAPIアクセスが事業期間中継続して利用可能である
- Assumption 3: 人流データプロバイダーが対象エリアのデータを提供可能である
- Assumption 4: 自治体職員がWebブラウザを使用した基本的な操作が可能である
- Assumption 5: GensparkおよびGoogle NotebookLMのサービスが事業期間中安定して提供される
- Assumption 6: 東京都のセキュリティ指針が事業期間中に大幅変更されない
- Assumption 7: 500万円の事業予算内でシステム構築・運用が完結する

### Dependencies

- Dependency 1: 東京都による公募詳細仕様書の確定とKPI値の確定
- Dependency 2: モデル地域の自治体からの協力体制の構築
- Dependency 3: 人流データプロバイダーとの契約締結
- Dependency 4: SNS API（X/Instagram）の利用承認
- Dependency 5: LINE公式アカウントの設定・運用体制の確立

---

## Risks & Mitigation

| Risk | Impact | Probability | Mitigation Strategy |
|------|--------|-------------|-------------------|
| SNS APIの仕様変更・利用制限強化 | High | Medium | 複数データソースの併用、代替API（Bluesky等）の調査 |
| 人流データの精度が不十分 | High | Medium | 複数プロバイダーのデータを突合、現地調査との補正 |
| 職員のITリテラシー不足で自走運用が困難 | Medium | High | 段階的な研修プログラム、直感的なUI設計、動画マニュアル |
| 生成AIのハルシネーション（誤情報生成） | High | Medium | 職員による確認必須フロー、ファクトチェック機能の実装 |
| モデル地域の選定遅延 | Medium | Medium | Phase 1のSNS分析を早期着手、候補地の事前リストアップ |
| Genspark/NotebookLMのサービス停止・仕様変更 | High | Low | 代替AIサービスへの切り替え設計（疎結合アーキテクチャ） |
| 500万円の予算超過 | High | Medium | ローコードツール活用による開発コスト圧縮、SaaS優先、機能の優先順位付けによるスコープ調整 |

---

## Development Roadmap

### Phase 1: 現状分析とモデル選定（Q1）

- SNSデータ分析によるボトルネック特定
- モデル地域（3カ所程度）の確定
- 人流データプロバイダー・気象データソースの選定
- 技術アーキテクチャの詳細設計
- Genspark/Google NotebookLMの連携方式検証

### Phase 2: システム構築と試行（Q2-Q3）

- Dify/Make(n8n)ベースのプロトタイプ開発
- データ収集パイプラインの構築
- 混雑予兆アルゴリズムの実装・チューニング
- コンテンツ生成ワークフローの構築
- 実地検証（実証実験）

### Phase 3: 自走化支援と成果発信（Q4）

- ノーコードツールの運用マニュアル整備
- 自治体職員への引き継ぎ・研修
- 効果測定レポートの作成
- 都内他地域への横展開用ドキュメント作成

---

## Appendix

### Glossary

- **混雑予兆**: 現時点のデータから将来の混雑を予測すること。混雑が実際に発生する前の段階。
- **自走運用**: 受託事業者（専門家）の支援なしに、自治体職員が独力でシステムを運用すること。
- **ローコード/ノーコード**: プログラミング不要または最小限のコーディングでシステムを構築・運用する手法。
- **Dify**: AIワークフローを構築するためのオープンソースのローコードプラットフォーム。
- **Make (n8n)**: 各種サービスを連携させるワークフロー自動化ツール。
- **Genspark**: AIを活用した情報収集・リサーチツール。
- **Google NotebookLM**: Googleが提供するAIベースの分析・生成ツール。
- **混雑予兆レベル**: 1（平常）～5（危険水準）の5段階で表す混雑予測指標。

### References

- [東京都公募情報](https://www.jetro.go.jp/gov_procurement/local/articles/e11bc231822b29cc.html): 令和8年度AIを活用した混雑等未然防止事業業務委託
- 東京都セキュリティ指針（詳細仕様書にて指定予定）
- LINE Messaging API: https://developers.line.biz/ja/docs/messaging-api/
- Dify: https://dify.ai/
- Make: https://www.make.com/

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1.0 | 2026-02-03 | - | 初版ドラフト（元のSPEC.mdからの変換） |
| 1.0.0 | 2026-02-03 | - | テンプレートに基づく精緻化。ビジネスコンテキスト、ユーザーストーリー、詳細機能要件、非機能要件、技術制約、リスク分析を追加。Genspark/Google NotebookLM連携を反映。 |
| 1.1.0 | 2026-02-03 | - | 500万円を事業委託予算として正しく位置付け。クーポン機能をスコープ外に移動。予算制約（NFR-14）を追加。機能要件・ユーザーストーリーの番号を整理。 |
