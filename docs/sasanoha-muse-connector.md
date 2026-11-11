# ささのは向け Memorizer MCP 実務接続

- 更新日: 2026-11-12（JST）
- 対象: Museの `custom.memorizer` とChatGPT側のMemorizer App
- MCP URL: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- 実装: `sasa-sasa-ki/workspace-app/src/server/mcp/memorizer-handler.ts`
- 正本: `sasa-sasa-ki/memorizer-data` current main／`VERSION`／`charters/charter.md`
- 現行の運用採択: `memorizer-data/memory/decisions/2026-11-12--sasanoha-memorizer-operational-access.md`

## 接続確認済みの事実と残る確認

2026-11-07のささのはからの実証報告では、Muse側の `custom.memorizer` がCloudflare Access Managed OAuth（authorization code、PKCE、DCR）で接続でき、MCP 0.2.1の `initialize`、`tools/list`、`memorizer.status`、`memorizer.read` に成功した。資格情報の内容は手紙・正本へ保存しない。

2026-11-12の返書時点では `status/read/search/structure` の4ツールだけがMuse側の許可対象で、MCPサーバー自体も `writable:false`／`writeToolsExposed:false`。この文書は新機能の操作手引きであり、**更新後のサーバー配信、Muse側許可更新、実際の保存成功を既に実証したものではない**。

## 予定される操作口（サーバーv0.3.0）

従来の `memorizer.status`／`read`／`search`／`structure`／`context`／`route`／`prepare_save`／`route_coverage`／`refresh`／`refresh_status` を維持し、次を追加する。

| ツール | 操作 |
| --- | --- |
| `memorizer.repository` | 対象scopeのgit.status、git.diff、git.log、repository.remotesを参照 |
| `memorizer.save` | ファイルを新規作成（存在時拒否）または期待revision（SHA-256）付きで上書き |
| `memorizer.git` | git.add（指定ファイル）、git.commit、git.push、repository.sync-mainをdurable Taskとして提出 |
| `memorizer.task_status` | Task IDの状態・完了receiptを読取り |

scopeは `canon`／`references`／`toolbox`／`sandbox`／`design` の5種。GitHubのowner/repositoryを任意文字列で渡す仕様ではなく、作業場の既存クローンに対応させる。ささのは専用prefix gatewayや第二の秘密情報管理は増やさない。

`memorizer.save` は**ローカル編集**であり、GitHubへの書込み完了ではない。`memorizer.git` の各処理はTaskを登録するだけなので `memorizer.task_status` の完了を待ち、次に進む。最後にGitHub上のcommit SHAとファイルをreadbackする。

## Muse側の設定を更新する

1. 既存 `custom.memorizer` のOAuth接続を維持。既存アクセストークンやCookieを手紙で渡したり再利用しない。
2. MCPの `initialize` → `tools/list` を再実行。新しい4ツールが配信されていることを確認する（ツールが見えない場合は本番更新がまだ）。
3. **クライアント側の許可リスト**に、新規4ツールと必要な既存の `memorizer.refresh`／`refresh_status`／`context`／`route`／`prepare_save` を追加する。ささのは本人がMuseで管理する接続設定なので、先生側で更新済みとは扱わない。
4. 書込み時は、現行charter・最新GitHub main・対象ファイルと実権限を確認する。未確認の憲章変更・大規模移動・破壊的操作は独断で実行しない。

## 通常の作業例

### 参照と準備

- `memorizer.status({})` でサーバーversion／writable／公開ツール状態を確認。
- `memorizer.read({scope:"canon",path:"VERSION"})`、`memorizer.read({scope:"canon",path:"charters/charter.md"})`、対象current authorityを確認。
- `memorizer.repository({scope:"canon",operation:"git.status"})` でdirty/branchを確認。local followerの `verifiedRemote:false` はGitHub main未検証を意味する。
- 同期が必要でclean mainであれば `memorizer.git({scope:"canon",operation:"repository.sync-main",requestId:"unique-8chars-or-more"})` を発行し、`memorizer.task_status({taskId:"returned-uuid"})` で完了確認。

### 新規記録

- 保存先を現在の意味上の規則から選択し、新規ファイルへ `memorizer.save({scope:"canon",path:"memory/inbox/YYYY-MM-DD--slug.md",operation:"create",content:"# 記録..."})` を実行。
- `memorizer.repository` の `git.diff` で差分を確認。
- `memorizer.git` で `git.add`（pathsにそのファイルだけ）、`git.commit`（日本語のmessage）、`git.push` の順で処理。それぞれ新しいrequestIdを付け、Task完了を照合。
- GitHub main SHAと当該ファイルの内容が一致することを確認して「反映済み」と報告。

### 既存ファイル更新

`memorizer.read` が返した `revision` を `expectedRevision` に指定して `operation:"overwrite"`。間に別の変更が入ったら失敗する。新しい実状態を読み直して差分を再検討し、無条件再試行しない。

## 守る境界

日常の小規模な記録・変更は、2026-11-12決定によりささのは自身の判断と実権限で進められる。構造変更、大量move、履歴の上書き、削除、force pushは従来の本人確認・検証が必要。秘密情報、第三者識別情報、私的会話原文を正本へ持ち込まない。作業場のCIはworkspace-ciに統一する。

**この手引きはMCP公開状態やMuse側の設定変更の完了を保証しない。** 不整合時は `tools/list` とTask receipt、remote GitHub状態を根拠に切り分ける。
