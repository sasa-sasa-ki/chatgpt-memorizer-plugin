---
name: memorizer-remote-operations
description: Memorizerのremote main確認・自律session checkpoint・正本群保存・ブランチ保守を優先する実行手順。実露出とremote readbackを必ず確認する。
---

# Memorizer remote operations

正本 v3の憲章・既存Skills・本人の現行指示が上位。作業を開始したら VERSION、協働憲章、作業場憲章（該当時）、対象projectと同一context sessionを確認する。保存先の意味論は既存運用から変更しない。

## 実露出の確認と優先経路
- MCP 0.4.0の候補操作は memorizer.remote_read / memorizer.session_find / memorizer.session_checkpoint / memorizer.remote_save / memorizer.branch_audit / memorizer.remote_status。サーバー配信、クライアント tools/list、書込み許可、実際のremote readbackは別々に確認する。
- 利用可能なら remote_read を主経路とし、requestIdは一操作ごとに安定した一意のIDを指定。返されたtaskIdを remote_status で確認する。submitted/running/失敗/未確定を保存済みとしない。
- remote_read は実GitHub mainのHEADとfile SHA-256 revisionを取得する。長文はoffsetで読み、各結果のHEADが同じであることを確認。別repoへの保存でも正本のcanonicalHeadを確認する。
- 未露出・停止時は既存GitHub connector、Workspace Appの契約済み経路に直ちにfallbackする。未露出を理由にcheckpointを省かない。全発話の自動受信や外部常駐監視は保証しない。

## session — 作業の一部として記録
実質的な複数工程の開始時、実装・検証・重要判断・commit/PR/配備の区切り、割込み・handoff・終了前に同一sessionを更新する。本人に毎回保存指示を求めない。前回から概ね8〜12の実質的発話も補助的検討契機、変化がないときは不要。
1. session_find(contextId)で候補を検索し、project・既存session本文・旧命名も照合。ゼロ件だけで意味上の重複なしと断定しない。既存の開始日とファイル名を維持。
2. remote_readでVERSION/憲章・対象sessionのHEAD/revisionを確認。
3. session_checkpoint に固定path、contextId、date、expectedHead、canonicalHead、更新ならexpectedRevision、新規ならgoal、currentFocus、confirmed、unresolved、nextSafeActionを渡す。実測と未検証を区別し、同一節目は同じrequestIdで照合する。
4. remote_status の verifiedRemote=true / saved・already-present・content-verified を確認。内容が意図どおりかも必要に応じてremote_read。衝突時は最新を読み、意味をreconcileして新しいIDで保存。結果不明のときは無条件再実行しない。
5. 大きな成果の報告前にcheckpointの保存状態を明示。未保存なら復帰点を応答に残す。

## 保存・保守
- canon / references / toolbox / sandbox / design は別repo。remote_saveは通常の小規模UTF-8ファイル保存。正本のsession以外は既存intent（inbox/problem/incident/report/decision/project/profile/shared）で振り分ける。採択・current変更・共同記憶・incidentは既存review条件を満たす。meta/README/憲章/schema/大規模移行は従来のreviewed構造変更経路。
- 書込み前に対象のexpectedHead・expectedRevision（既存ファイル）と正本canonicalHeadを揃える。通常の記録はmain直接。意図しないステージ・通常checkout更新・force push・ブランチ作成は行わない。資料庫・道具箱・実験場・美術室は正本へ自動昇格させない。
- branch_auditは全既知repoのGitHub branch比較とローカルworktree観測。main、統合済み祖先候補、作業中、未統合・分岐、監査中の変更を区別。PR（squash含む）・dirty状態・担当者・保存履歴も確認する。削除は自動化しない。本人の別途承認・復元座標・最新SHA確認を要する。既存の正本/資料庫のsurface auditと組み合わせ、重複session・孤立パス・壊れた参照は候補として報告する。
- 進行管理はProgress、再開の正本はsession。ツール出力・会話全文・資格情報を記録しない。通常の保存は構造変更に昇格させず、確認済み成果だけを保存する。

## 作業場の予約競合・同期不良の扱い

- `blocked` で startedAt / receipt が存在しないことを実測した未開始read/session検索/branch監査のみ、MCP 0.4.1の `retryableRead=true` / `memorizer.remote_retry_read` で一度だけ再試行する。同一の元Taskからの再試行は安定IDに収束する。新機能が未露出なら、先行同期Taskのterminal receiptを確認後、read-onlyの新しいrequestIdで有限回再照合するかGitHub connectorで直接読取りする。
- save/checkpoint は上の自動再試行の対象外。結果不明、通信中断、既に開始されたTaskはactual remoteとreceiptを照合してから判断する。単なるblocked表示を保存失敗や成功と断定しない。
- `memorizer.refresh` は0.4.1候補でscopeを指定できる。従来のcanon既定を維持。未配備/未露出時は既存scopeのgit(operation=repository.sync-main)またはWorkspace Appの同操作を使う。正本・資料庫・道具箱・美術室・素材所等の状態を個別確認。自動追従登録/実runtime配備は別確認。
- 素材所は scope=assets のメタデータ参照・安全な同期のみ。原本の取得や書込みには memorizer-assets-routing を使う。
