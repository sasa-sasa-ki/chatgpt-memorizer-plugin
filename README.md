# ChatGPT Memorizer Plugin

ChatGPTから**正本の構造に沿って読み取り・検索・保存先判定を行う**ためのPrivate Plugin構想。Memorizer v3の協働憲章・既存Skill・save-first運用は変更せず、MCPの実行ツールを段階的に追加する。

## 設計資料

- [アーキテクチャ v0.3](docs/architecture.md) — 正本と資料庫の参照、未定義ディレクトリ検出、自動誘導保存、imozuruの調査機能
- [MCPツール契約 v0.3](docs/tool-contracts.md) — tools/listに公開する候補、read/write境界、sourceとcommitの検証
- [研究エンジン v0.2（資料庫）](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/memorizer/chatgpt-memorizer-plugin-research-engine-design-v0.2.md) — 原典探索、引用照合、実行フェーズ

## 配置と実行上の境界

- Plugin endpoint候補: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- Local: `@dev/@projects/@plugins/chatgpt-memorizer-plugin`
- 正本: `sasa-sasa-ki/memorizer-data` current canonical branch / `VERSION` / `charters/charter.md`
- 作業場: `sasa-sasa-ki/workspace-core` の既存Action Contract
- GitHubの正本と資料庫は別の責務。研究原典、検索結果、indexやcacheを自動的にcurrent authorityへ昇格させない。
- `@plugins` は現状group。リポジトリはworkspace-coreで独立Gitプロジェクトとして操作できる。group自体のWorkspace化は別の検討対象。

**状態:** 設計文書作成段階。MCP backend、実行ツール、Plugin登録、デプロイは未実装。Skillが見えていてもMCP toolが接続・公開済みとは判定しない。
