---
name: memorizer-session-checkpoints
description: MANDATORY development-milestone session checkpoint. Apply proactively to substantive implementation, testing, releases, deployments, repository changes, handoffs, context switch and long-running tasks; save progress to GitHub memorizer-data memory/sessions without waiting for an explicit user request. Preserves same-context continuity across chats.
---

# 開発マイルストーンの自律Session記録（強制ゲート）

## 目的・適用範囲

このSkillは `memorizer-bootstrap` と `memorizer-canon-operations` の既存session lifecycleを**補強する実行規則**である。実質的な開発・実装・検証・調査・リリース・長時間作業に適用する。**利用者が「保存して」と言うまで待たない。** 会話全文や定時スナップショットの大量記録は目的としない。

正本は GitHub `sasa-sasa-ki/memorizer-data` のcurrent canonical branch（通常 `main`）。開始時に `VERSION`、`charters/charter.md`、作業場を伴う場合は `charters/workspace-charter.md` と対象project authorityを確認する。platform / system / 利用者明示指示および既存の秘密情報・第三者privacy制約は常に優先する。

## 必須トリガー — 進展が確定した時点で保存

対象文脈に実質的な変化が生じたら、**作業終了や会話移行の依頼を待たずに**、意味的な節目ごとに既存sessionを更新する。次はいずれもcheckpoint対象：

1. **実装の一区切り**：コード・構造・UI・ツール・Runtime機能が実装され、次工程へ移れる状態になった（local作業が未commitでも観測状態を明記して保存）。
2. **実機検証やCIの成果**：初めて動作した、テスト / 型検査 / ベンチマーク / CI成功、重要な不具合の再現・原因特定・修正確認。失敗でも次の作業を変える知見なら保存。
3. **GitHub等の確定成果**：重要なcommit / PR / merge / release / deployment / model checkpoint・昇格候補・artifact登録が完了した。変更に関係するSHA・PR等の参照を必要最小限で記録。
4. **方針・構造・依存関係の重要な変化**：実装方式の変更、model / dataset / 祖先系譜、repositoryやtoolchainの切替、重大な制約や既知の未解決事項の発見。
5. **handoff・中断・危険な継続点**：別chatへ移る、別projectに切り替える、timeout・接続中断が懸念される、作業を一時中断する、長時間作業のPhaseが完了した。

単発の雑談、無意味な個別tool call、同義の中間報告だけでは更新しない。対象に複数の小さな進展が連続した場合は、**同じPhaseの確定点に一度まとめて更新**する。作業中に過剰なGitHub書込みをせず、ただし複数Phaseの実装が完了したのに最終turnまで無記録のまま放置しない。

## 実行手順 — checkpoint は完了条件の一部

1. **contextの同定**：既存の `memory/sessions/` の同一文脈ファイルを探して読み、対応する `projects/<stable-id>/project.md`、必要なdecision / inboxおよびGitHub / local実状態と照合する。別chat・別日付でも文脈が続けば**同一ファイルを更新**し、日付で分割・重複作成しない。
2. **開始時の記録**：実質的な多stepの開発を開始したら、まだ同一sessionがない場合だけ `memory/sessions/YYYY-MM-DD--<stable-context-slug>.md` を作る。開始日を固定する。作業完了まで作成を遅らせない。
3. **節目での追記/更新**：開始・更新日、goal、関連project、**何が確定したか**、動作検証と根拠、実装済みと未実装の区別、重要な変更理由、commit/PR/CI receipt、local dirty state、未解決事項、**次に最初に行う具体的行動 `nextSafeAction`** を短く残す。確認済み / 未確認 / 仮説・候補を混同しない。
4. **直接保存・照合**：通常は正本current branchにGitHubのwrite/commitとして反映し、続けて**remote readback**する。localメモ、ChatGPT Memory、会話要約、Progress Pluginの履歴だけで保存完了と見なさない。保存操作は `memorizer-canon-operations` のprocedureを使う。
5. **意味的完了報告**：大きな開発成果を「完了」とユーザーに報告する際には、可能な範囲でsession保存も同じmilestoneに含める。記録済みなら簡潔にその旨を伝え、GitHub保存ができなければ**未保存であることと復帰点**を明記して報告する。

**実行ゲート（短縮形）**： `milestone detected → same-context session identified → verified facts summarized → GitHub main saved → remote readback → handoff-ready`。

## 異常時・非同期の境界

- 書込み不可、permission不足、衝突、GitHub障害のときは保存を捏造しない。短い未保存のhandoff文面（目的・完了・未完了・重要な参照・nextSafeAction）を現在の返答に残す。次回にsource stateを再照合してから保存し、競合を無理に上書きしない。
- 他のchatや別作業が同じsessionを並行更新している場合、remote最新を読み直しsemantic mergeする。単純な上書きや同じmutationの無条件再試行は禁止。
- ChatGPTによるバックグラウンド常時監視や会話外での自動記録を保証しない。この強制ゲートは**作業・会話中にツールで保存可能なタイミング**に適用する。
- `session` は経過とhandoffの責務。current projectの確定した現状は `project.md`、採用済み長期判断は `memory/decisions/`、単独の暫定発見は `memory/inbox/`。他の保存先が必要でもsession checkpointの継続履歴を省略しない。

## 次のchatの読込

新chatで開発再開を依頼されたら、memoryや旧チャット要約だけで着手しない。`memorizer-bootstrap` → 同じ文脈の最新 `memory/sessions/` → `project.md` → relevant inbox/decision → GitHub / workspace実状態の順に照合する。最後の `nextSafeAction` を明確化して再開し、以後も新しいmilestoneで**同一sessionを継続更新**する。

## 専用MCPを用いる優先経路（0.4）

`memorizer-remote-operations` を併用する。実際に `memorizer.session_checkpoint` が利用できる場合は、remote_read → checkpoint → remote_status（verifiedRemote=true）を通常経路とする。旧inventoryでは既存GitHub保存経路へfallbackし、節目の記録を省略しない。一定の発話数は補助目安であり、自動イベント監視の保証ではない。
