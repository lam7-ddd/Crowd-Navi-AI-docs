# User Stories

## Epic 1: 混雑予兆検知

### US-1: 混雑予兆アラート

**As a** 自治体職員,
**I want** 混雑が発生する前にアラートを受け取りたい,
**so that** 事前に分散施策を準備・実行できる

**Acceptance Criteria:**
- [ ] 混雑予兆レベル（5段階）が算出され、閾値超過時にLINE/Slackで通知される
- [ ] 通知にはレベル、対象エリア、予測混雑時間帯、推奨アクションが含まれる
- [ ] 過去データとの照合結果が確認できる

**Priority**: Must Have

### US-2: データ統合確認

**As a** 自治体職員,
**I want** SNS発話量・人流データ・気象データを統合的に確認したい,
**so that** 混雑予兆の根拠を理解して適切な判断ができる

**Acceptance Criteria:**
- [ ] ダッシュボード上でSNS発話量、人流データ、気象データが時系列で表示される
- [ ] データソースごとの混雑予兆への寄与度が可視化される

**Priority**: Should Have

## Epic 2: 施策生成・配信

### US-3: コンテンツ自動生成

**As a** 自治体職員,
**I want** 混雑レベルに応じた分散誘導テキストを自動生成したい,
**so that** 素早くターゲットに合わせた情報を配信できる

**Acceptance Criteria:**
- [ ] 混雑レベルに連動してターゲット層（訪日客/国内客）別の多言語テキストが生成される
- [ ] 生成テキストを職員が確認・編集してから配信できる
- [ ] プロンプト（指示文）をノーコード画面で職員が修正できる

**Priority**: Must Have

### US-4: 観光客向け情報提供

**As a** 観光客,
**I want** 混雑を避けて快適に観光したい,
**so that** 限られた時間を有効活用できる

**Acceptance Criteria:**
- [ ] LINE/SNS/Web等の複数チャネルで分散誘導情報を受け取れる
- [ ] 穴場スポットや代替ルートが具体的に提示される
- [ ] 多言語（日本語、英語、中国語、韓国語）で情報が提供される

**Priority**: Must Have

## Epic 3: 効果測定

### US-5: 効果測定ダッシュボード

**As a** 自治体職員,
**I want** 施策の効果をグラフで確認したい,
**so that** 次の施策に活かせる

**Acceptance Criteria:**
- [ ] 施策実施前後の人流変化がグラフ化される
- [ ] 配信到達率等の施策KPIが表示される
- [ ] レポートをPDFまたはCSVでエクスポートできる

**Priority**: Must Have

### US-6: 事業成果報告

**As a** 東京都担当者,
**I want** 事業全体の成果を報告書として出力したい,
**so that** 事業評価と横展開の判断材料にできる

**Acceptance Criteria:**
- [ ] モデル地域ごとの成果サマリーが自動生成される
- [ ] 公募要件で定められたKPIの達成状況が集計される

**Priority**: Should Have

## 次のセクション

[← Business Context](/spec/business-context) | [Functional Requirements →](/spec/functional-requirements)
