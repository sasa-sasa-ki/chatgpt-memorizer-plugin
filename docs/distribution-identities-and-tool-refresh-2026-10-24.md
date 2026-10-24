# Memorizer：個人用Skillと専用MCPアプリの更新境界（2026-10-24）

## 現在の配布実体

| 系列 | 識別子・正本 | 配布版 | 役割 |
| --- | --- | --- | --- |
| 個人用Memorizer Skill Plugin | `plugins_6abebebf1f588191b80687e963424798` | `0.7.3` | 既存8 Skill + 新規 `memorizer-organization-readiness` Skill。新Release `pluginrel_6adc978e76608191a4d94e428c541fb7`、Creator読戻し確認 |
| 専用Memorizer ASDK App | `asdk_app_6ad5aa3fb6d88191b5e93d48784e72cc` | 登録済み `1.0.0` | MCPサーバーの `tools/list` に基づく動的ツール登録。個人用Skill Pluginとは異なる |
| このGitHubリポジトリ | `sasa-sasa-ki/chatgpt-memorizer-plugin` | `0.1.1` | 専用ASDK Appを参照する薄いPlugin package / 9 Skillsのソース案内 |

**注意**：GitHubリポジトリ`chatgpt-memorizer-plugin`の`0.1.1`を、個人用`memorizer-plugin`の`0.7.3`へ直接置換しない。名前、version、manifest、Skillの集合、アプリ接続条件が違う。

## MCPツール更新の前提

- 専用MCP endpoint: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- 現在サーバーから利用可能な10ツール: `memorizer.status`, `memorizer.structure`, `memorizer.read`, `memorizer.search`, `memorizer.context`, `memorizer.route`, `memorizer.route_coverage`, `memorizer.refresh`, `memorizer.refresh_status`, `memorizer.prepare_save`
- `Toolbox audit:surfaces` は **CLIとして実装済み**。新しいMCPツールとしてはまだ公開されていない。MCP tool refreshだけで`memorizer.audit_surfaces`が現れるとは案内しない。
- 2026-10-24、個人用PluginをPlugin Creatorで`0.7.3`へ更新しrelease読戻し確認（合計9 Skills、既存8 Skills残存）。専用ASDK AppのMCP bindingは変更せず。
- 同日、`memorizer.status`, `structure`, `search`, `route`, `route_coverage`, `context`, `read` は認証済みチャット経由で読取成功。`memorizer.refresh` は安全性チェックによりブロックされたため、**同期成功やrefresh E2E完了と主張しない**。`status`のremoteFreshnessは`not_verified`であり正常な保守的表示。
- Cloudflare API tokenの`verify`は有効を返した。Worker APIはread-only観測に限り、コスト・auth境界維持のため、この工程ではWrangler deploy、新DO、DB、常時pollingは実施していない。

## 利用者ができる最後の操作

ChatGPTのアプリ／プラグイン設定で専用 **Memorizer** MCP Appを選択し、ツール一覧を更新／再読込する。認証更新が求められるときだけ既存のCloudflare Access OAuthでログインし、現行10ツールを確認する。ツール一覧更新と個人用Skill Pluginの新Releaseは別の操作である。新しいToolbox監査のMCPツールを使いたければ、Workspace App backendへ別途read-only Tool契約を実装・CI・deployしてから再度更新する必要がある。

## 失敗時

404やHTTP 401、MCP tools/list 0件なら既存endpoint・OAuth・Worker状態を確認する。ファイル書込を解禁したり、ローカルの未追跡を勝手に消したりして修復しない。GitHub正本mainとfollower checkoutが一致しない場合は、既存の`repository.sync-main`契約とTask Receiptを照合してから継続する。同期更新が安全性チェックで止まる場合は停止・記録し、迂回実行しない。
