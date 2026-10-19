# Memorizer MCP 登録ガイド（2026-10-19）

## エンドポイント

- **MCP サーバー URL:** `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- Transport: **Streamable HTTP**
- 表示名（推奨）: `Memorizer`
- 認証: 現行 `workspace.sasanoha.dev` の Cloudflare Access / OAuth フロー。OAuth sign-in は ChatGPT の登録画面で本人が行う。SecretやCookieを登録手順のテキストへ貼り付けない。
- 提供範囲: **read-only / prepare-only**。現行正本 `GitHub main`を直接更新するツールはまだ公開していない。

## 登録する操作

1. ChatGPT のプラグイン / アプリ設定から、MCPサーバーを追加する操作へ進む。
2. 上記の Streamable HTTP URLを正確に指定する。短い `/apps/memorizer` ではなく `/apps/memorizer/mcp` を使用する。
3. 求められた場合、Cloudflare Access / OAuthで本人認証する。
4. 登録済みのアプリ/プラグインのツール一覧を更新し、次の7ツールが公開されることを確認する。
5. `memorizer.status` と `memorizer.context` を使ってread-only E2Eを実施する。読み取り先は作業場ローカルのfollowerコピーであり、`verifiedRemote: false` が正しく付くことを確認する。
6. 既存の `/mcp`、Development Toolkit、Agent Plugin、Progress Pluginが機能しているかを併せて確認する。

## 公開を期待する7ツール

- `memorizer.status` — v3正本のローカル版・charterとremote freshness状態
- `memorizer.structure` — 正本/資料庫/道具箱の構造と既存surfaceの区別
- `memorizer.read` — 指定されたリポジトリ内の相対パスの読み取り
- `memorizer.search` — リポジトリ単位で限定された全文検索
- `memorizer.context` — chartersと関連project contextの最小取得
- `memorizer.route` — 保存候補の意味論的分類（**保存しない**）
- `memorizer.route_coverage` — 未定義ディレクトリの検出（**書込認可しない**）

## Private Plugin パッケージ

当リポジトリは `plugin.json`、既存Memorizer Skill8件、新しいMCP routing Skill1件を含む。パッケージの `.app.json` では、**既存で検証済みのshared ASDK App ID**を参照している。

今回新しい独立した ASDK App をChatGPT側で登録した場合、確定した実際の `asdk_app_...` IDを `.app.json` の `apps.memorizer.id` へ置き換え、`npm run verify` 後にPluginを更新する必要がある。IDは推測しない。同じMCPをshared ASDKと専用Appから二重公開する場合は、ツールの重複/名前衝突に注意する。

専用MCP URLを直接登録するだけなら、上記のID変更を済ませる前でもサーバー自体の動作確認が可能。

## 検証と留保

- Local MCP `initialize` と `tools/list`: HTTP 200で通過（7ツール定義）。
- 本番 Worker v`aa7546cf-5b90-4216-917f-52a810e6344f`: 2026-10-19にCloudflare 100% deploymentで確認。
- 登録先MCPのOAuth resource metadata: 未認証 GET に対してHTTP 401と有効な認証サーバー案内が返る。
- 既存 `/mcp`、Agent Plugin MCPでも同じ未認証境界が維持される。Worker Service BindingはAgent含めて既存のまま。
- Workspace Appの統合branch `feat/memorizer-release-20261019`、HEAD `d3347d97fbde1089786568b51694737334fd7b92` をデプロイ。
- `workspace-ci ci.one-shot` がclone、install、check、buildのすべて成功。
- **未確認:** ChatGPT本人の接続セッションからの認証付き `tools/call`。MCP登録後の最終スモークテストが必要。リモートGitHub`main`のfreshness照合、正本write、imozuru本実行は未実装。
- Cloudflare旧配信Worker version: `df0caa9c-abe2-481e-9061-c945a334a139`。回帰問題があればこのバージョンへの明示的な再配信を検討する（現在は旧版を自動復旧していない）。

## トラブルシュート

- `401 Unauthorized`：未認証状態なら正常。ChatGPT側OAuth sign-inの状態を確認。
- `tools/list`が空：ユーザーが登録したURL、認証、アプリのツール更新を確認。Skill同梱はMCP接続成功と同義ではない。
- `memorizer.read`が失敗：ローカルWorkspace Core/VPC到達、許可された相対パスと実際のファイル有無を確認。任意パスやSecretを読むために権限を広げない。
- `verifiedRemote: false`：設計どおり。正本currentを主張する前にはGitHub `main`を直接照合する。
- `research.*`が無い：imozuru型Research Engineの実処理は後期機能であり、今の7ツールには含まれていない。
