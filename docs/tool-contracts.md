# Memorizer MCP tool contracts — v0.3.0

Endpoint: `https://workspace.sasanoha.dev/apps/memorizer/mcp`。本仕様は `workspace-app/src/server/mcp/memorizer-handler.ts` の実装対象。実際の本番反映と利用可否は認証済み `tools/list`／`tools/call` で検証する。

## 基本原則

正本のcurrent `VERSION`／`charters/charter.md`、対象のcurrent authority、現在の利用者明示指示を実務判断の基準とする。Memorizer MCPは独立した正本やcredential planeを持たず、既存のworkspace-core Action Contractを利用する。

scopeは以下の5種類：`canon`（memorizer-data）、`references`（memorizer-references）、`toolbox`（memorizer-toolbox）、`sandbox`（memorizer-sandbox）、`design`（memorizer-design）。

## 参照と保存準備（従来互換）

- `memorizer.status`: backendとVERSION、charter、local followerの観測、writeツールの公開状態
- `memorizer.structure`: 対象scopeの限定tree
- `memorizer.read`: 指定fileの内容とSHA-256 revision。local followerであり最新remote保証ではない
- `memorizer.search`: 対象scope内の限定検索
- `memorizer.context`: 正本current gateと任意project
- `memorizer.route`: 意味論上の保存先候補のみ。書き込まない
- `memorizer.prepare_save`: inbox・共同記憶の事前チェックのみ。書き込まない
- `memorizer.route_coverage`: 未定義の保存surfaceの探索
- `memorizer.refresh`／`memorizer.refresh_status`: 従来のcanonical follower同期

## v0.3.0追加ツール

| ツール | 必須引数 | 動作 |
| --- | --- | --- |
| `memorizer.repository` | `scope`, `operation` | git.status/git.diff/git.log/repository.remotes をread-onlyで呼ぶ |
| `memorizer.save` | `scope`, `path`, `operation`, `content` | create-only、または `expectedRevision`（現行SHA-256）付きoverwriteでローカルfileへ反映 |
| `memorizer.git` | `scope`, `operation`, `requestId` | git.add／git.commit／git.push／repository.sync-main をdurable Taskとして登録（対象fileまたはcommitメッセージを追加指定） |
| `memorizer.task_status` | `taskId` | Task結果の参照、再送しないためのreceipt確認 |

`memorizer.save` の戻り値は `state=local-file-updated` とrevisionであり、GitHub反映済みという意味ではない。commitやpushの成功も、`memorizer.git` がTaskを受理しただけでは保証されない。Task IDで完了を確認し、最後に**GitHub current remote SHAと対象fileを再取得**（remote readback）して反映を確定する。

`memorizer.git(operation="git.add")` は `paths` を明示（最大20ファイル）。`git.commit` は `message` を指定。`requestId` は長さ8以上の固有文字列とし、同じ操作の不明結果で重複実行しない。

本ツールは任意のユーザー指定GitHub repoやOSパスを受け付けず、既知の5つのlocal workspace scopeへ対応する。**ささのは専用のprefix制限や形式上の段階承認は設けない**。代わりに現在の憲章・実権限と人間の採択条件を尊重する。通常の小さな記録に先生の代行は不要だが、構造変更・削除・復元困難な操作は明示確認と適切な検証を要する。

秘密情報や相手の私的記録を保存しない。相手の記述を無断で破壊せず、並行更新・dirty・diverged等では実状態を照合する。研究資料や検索結果を採択済みの決定へ自動昇格しない。

## E2Eの判定

1. 認証済みMCP `initialize`→`tools/list` で新規ツールが存在することを確認する。
2. 既存の read/status を実行し、適切な `scope` と現行VERSIONを確認する。
3. 許可された小さな検証用ファイルをcreateし、local Git差分を確認。stage→commit→pushの各receiptを確認する。
4. GitHub remoteでファイル内容とcommit SHAを照合する。
5. 既存パスcreateの拒否、古いexpectedRevisionのoverwrite拒否、相対path外・秘密値の拒否を確認する。大きなファイル操作・削除による破壊試験は実施しない。

本番MCPの追加4ツールは、配信後にMuse側 `custom.memorizer` の許可リストも更新しない限りささのはから使用できない。既存OAuth接続を再利用し、認証情報の実値を記録・転送しない。
