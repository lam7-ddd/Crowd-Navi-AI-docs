# Functional Requirements

## Core Features

### FR-01: 混雑予兆アラート

**Description:** SNS発話量、GPS人流データ、気象データを統合解析し、混雑予兆を5段階で判定。閾値超過時に職員へリアルタイム通知する。

**User Interaction:** 職員はLINE/Slackでアラート通知を受信。ダッシュボードで詳細を確認。

**Business Rules:**
- Rule 1: 混雑予兆レベルは5段階（1:平常、2:やや混雑、3:混雑、4:非常に混雑、5:危険水準）
- Rule 2: レベル3以上で職員に自動通知
- Rule 3: 過去の同曜日・同時間帯・同イベントデータとの比較を必須とする

**Inputs:**
- SNS発話量（X/Instagram）
- GPS人流データ
- 気象データ（気温・天候・降水確率）
- イベントカレンダー

**Outputs:**
- 混雑予兆レベル（1-5）
- 対象エリア
- 予測混雑時間帯
- 推奨アクション

**Priority:** Must Have

### FR-02: コンテンツ自動生成

**Description:** 生成AI（Genspark/Google NotebookLM）を用いて、混雑レベルとターゲット層に応じた多言語の分散誘導テキストを自動生成する。

**User Interaction:** 職員がノーコード画面でプロンプトを編集→生成→確認→配信の流れ

**Business Rules:**
- Rule 1: ターゲット層（訪日客/国内客）と言語（日/英/中/韓）に応じたテキストを生成
- Rule 2: 穴場スポットと代替ルートの推薦を含む
- Rule 3: 職員の確認・承認なしに自動配信しない（人間のチェックを必須とする）

**Priority:** Must Have

### FR-03: 効果測定ダッシュボード

**Description:** 施策実施前後の人流変化をグラフ化し、各種KPIを可視化するダッシュボード。

**User Interaction:** 職員がWebブラウザでダッシュボードにアクセス、期間・地域を選択して表示

**Business Rules:**
- Rule 1: 施策実施前後の比較表示を標準とする
- Rule 2: モデル地域ごとの横比較が可能
- Rule 3: レポートのPDF/CSVエクスポートに対応

**Priority:** Must Have

## Data Management

### FR-04: データ収集・統合

**Description:** 複数のデータソース（SNS、人流、気象）を定期的に収集し、統合データベースに格納する。

**Data Models:**
- SNS発話データ（タイムスタンプ、地域、発話量、キーワード）
- 人流データ（タイムスタンプ、地域、推定人数、移動方向）
- 気象データ（タイムスタンプ、地域、気温、天候、降水確率）
- 施策ログ（施策ID、実行日時、対象エリア、内容、効果指標）

**Data Retention:** 事業期間中（契約確定日～令和9年3月31日）のデータを保持

**Priority:** Must Have

## Integration Requirements

### FR-05: SNSデータAPI連携

**Description:** X（旧Twitter）およびInstagramのAPI経由で、対象地域に関する発話データを取得する。

**Frequency:** 15分～1時間間隔（混雑予兆レベルに応じて動的調整）

**Priority:** Must Have

### FR-06: 人流データAPI連携

**Description:** GPSベースの人流データプロバイダーとAPI連携し、対象エリアの推定人数を取得する。

**Frequency:** リアルタイム～15分間隔

**Priority:** Must Have

### FR-07: LINE/SNS/Web配信連携

**Description:** 自治体LINE公式アカウント、SNS（X/Instagram）、Webポータルへの分散誘導情報の配信。

**Frequency:** 職員の承認後、即時配信

**Priority:** Must Have

## Error Handling

### FR-10: データソース障害時の縮退運転

**Condition:** SNS API、人流データAPI、気象データAPIのいずれかが取得不可

**Expected Behavior:** 取得可能なデータソースのみで予兆判定を継続（精度低下を明示）

**User Feedback:** ダッシュボード上に「一部データソース取得不可」のバナーを表示

**Recovery:** API復旧後、自動的に通常モードに復帰

**Priority:** Must Have

## 次のセクション

[← User Stories](/spec/user-stories) | [Non-Functional Requirements →](/spec/non-functional-requirements)
