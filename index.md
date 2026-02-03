---
title: Crowd-Navi-AI - Requirements Specification
---

# AI混雑予兆検知・分散支援プラットフォーム

## Requirements Specification (SPEC.md)

本プロジェクトは、東京都「令和8年度AIを活用した混雑等未然防止事業」として、観光地の混雑をAIで予測し、自治体職員が専門家に依存せず自走して混雑分散施策を実行できるローコードプラットフォームを構築します。

## ドキュメント

- **[SPEC.md (Requirements Specification)](SPEC.md)** - 完全な要件定義書

## プロジェクト概要

| 項目 | 内容 |
|------|------|
| プロジェクト名 | Crowd-Navi-AI |
| 事業名 | 令和8年度AIを活用した混雑等未然防止事業 |
| 発注者 | 東京都 |
| 予算 | 500万円 |
| 期間 | 令和8年度 |

## 主要な機能

1. **混雑予兆検知** - SNS発話量・人流データ・気象データを統合解析
2. **施策生成・配信** - 生成AIによる分散誘導コンテンツの自動生成
3. **効果測定** - 施策実施前後の人流変化を可視化

## 技術スタック

- ローコード基盤: Dify, Make/n8n
- 生成AI: Genspark, Google NotebookLM
- 配信: LINE Messaging API, 各SNS API

---

*このドキュメントはGitHub Pagesでホストされています*
