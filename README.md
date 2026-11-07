# ChatGPT Memorizer Plugin

ChatGPTから**正本の構造に沿って読み取り・検索・保存先判定を行う**ためのPrivate Plugin構想。Memorizer v3の協働憲章・既存Skill・save-first運用は変更せず、MCPの実行ツールを段階的に追加する。

## 設計資料

- [アーキテクチャ v0.3](docs/architecture.md) — 正本と資料庫の参照、未定義ディレクトリ検出、自動誘導保存、imozuruの調査機能
- [MCPツール契約 v0.3](docs/tool-contracts.md) — tools/listに公開する候補、read/write境界、sourceとcommitの検証
- [登録ガイド](docs/registration.md) — 本番MCP URL、OAuth、10ツール、同期と登録後の確認点
- [ささのは向けコネクタ引継ぎ](docs/sasanoha-muse-connector.md) — MuseからのOAuth接続、初期read-onlyツール、実機E2E、共同記録の境界
- [保存・Session継続・研究再開 設計v0.3（資料庫）](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/memorizer/memorizer-save-session-continuity-research-resume-v0.3.md) — 本筋/寄り道分離、meta再発見、保存取引、研究再開
- [研究エンジン v0.2（資料庫）](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/memorizer/chatgpt-memorizer-plugin-research-engine-design-v0.2.md) — 原典探索、引用照合、実行フェーズ

## 配置と実行上の境界

- Plugin endpoint（本番で配信確認済み）: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- Local: `@dev/@projects/@plugins/chatgpt-memorizer-plugin`
- 正本: `sasa-sasa-ki/memorizer-data` current canonical branch / `VERSION` / `charters/charter.md`
- 作業場: `sasa-sasa-ki/workspace-core` の既存Action Contract
- GitHubの正本と資料庫は別の責務。研究原典、検索結果、indexやcacheを自動的にcurrent authorityへ昇格させない。
- `@plugins` は現状group。リポジトリはworkspace-coreで独立Gitプロジェクトとして操作できる。group自体のWorkspace化は別の検討対象。

**状態（2026-10-20）:** Private Plugin パッケージ v0.1.0 は実装済み・検証済み。既存8 Skill + MCP routing Skillと、登録済み専用Memorizer ASDK App参照を同梱。

Workspace App backendは[PR #41（draft）](https://github.com/sasa-sasa-ki/workspace-app/pull/41) のfeature branchでread-only / prepare-only MCP toolsを実装済み（8件の検証テスト、TypeScript/Astro型検査とbuild成功）。**元PR #41は未mergeですが、本番互換の統合branchを2026-10-20に更新・配信し、Cloudflare 100% deploymentを確認済みです。** 旧7ツールの認証付きtools/callは2026-10-19に成功。2026-10-20版は明示的な正本follower同期・受領確認・inbox保存準備を追加し、MCP 10ツールを配信済み。正本への自動書込みとimozuru実調査処理は後続段階。

## 2026-11-07 共同記憶 `memory/sasanoha/` 対応

正本に設立済みの[共同記憶領域](https://github.com/sasa-sasa-ki/memorizer-data/blob/main/memory/sasanoha/README.md)を、MCPルーティングとSkillから扱えるようにした。三つの分類は`sasanoha-note`（経過）、`sasanoha-discovery`（検証済み知見）、`sasanoha-letter`（手紙索引）。既存`memorizer.route`と`memorizer.prepare_save`の拡張であり、従来のinbox保存候補は維持する。保存準備はproposalのみ、**ささのは本人への直接GitHub write権限は付与しない**。

## 2026-11-07 Concept Yard（構想置場）への誘導対応

Plugin v0.1.3では、正式Project化前の構想を**ローカルConcept Yardに保管するルーティング指針**を `memorizer-mcp-routing` Skillへ追加した。正本は採択判断と最小限の索引を保持し、設計本文・`yard.json`・PoCはローカルで育成する。`shared-site-bbs` の仮配置は `@dev/memo/concept-yard/concepts/shared-site-bbs/`。

- `memorizer.route` や `memorizer.prepare_save` は従来どおり **正本向けprepare-only** で、Concept Yardを新しい`canon`保存先に加えない。
- ローカルの構想を実際に保存・読み取りする際は、現行作業場を確認してWorkspace Coreのファイル操作を使う。今回、Memorizer MCPに新しい書込toolは追加していない。
- Concept Yard内の構想を正本`projects/`へ無条件に昇格させず、後のPromotion Reviewを必須とする。
- Workspace固有の実在pathは仮配置なので、移動時には作業場の実測結果に従う。

## Pluginパッケージの検証

```sh
npm run verify
```

`plugin.json` と `.codex-plugin/plugin.json`、`.app.json`、Skill 9件の契約を検査する。既存Skillは2026-10-19時点の読み取り可能なバージョンを原文維持でパッケージに含め、現在の正本憲章・Skillに上書き権限を持たせない。
