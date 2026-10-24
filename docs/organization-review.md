# 正本・資料庫整理とプラグイン更新の境界

2026-10-24。Memorizer PluginのMCP公開ツールは従来どおり。今回の整理補助は**Toolboxのread-only監査**と、既存のSkillへの案内追加である。MCPの`memorizer.organize`等の新ツールを公開済みと誤認しない。

## 使い分け

| 役割 | 現行所有者 | 作業 |
| --- | --- | --- |
| 採択済みdecision・project現在値 | memorizer-data current main | 人間の判断と正本記録 |
| 文脈継続・checkpoint | memorizer-data memory/sessions | goal/anchor、confirmed、unresolved、nextSafeAction |
| 資料・出典・一般技術知識 | memorizer-references | 出典・日付・provenance |
| 構造の整理候補 | memorizer-toolbox `audit:surfaces` | project/decision/session/inbox/refsの相対リンク、metadata、候補分類 |
| GitHub同期・CIの実測 | workspace-core `repository.checkpoint`（採用待ち） | 作業ツリー、remote SHA、CI receipt |
| 表示・作業経過 | Progress Plugin | run/checkpoint表示 |

## 更新候補の確認

1. 最新の `VERSION=3.0.0`、`charters/charter.md`、`manage/plugin-contract.md`を確認。別チャットのdirty checkoutには書き込まず、current GitHub mainを再照合する。
2. Toolbox `npm run audit:surfaces` のJSONは仮説。`remoteVerified=false`・`truncated`を必ず報告。誤検知は人間レビュー対象。
3. `decision`のadopted/superseded、`project.md`のcurrent、sessionのmeaningful context、外部資料のprovenanceをそれぞれ独立して精査する。同じ結果を二つのcurrent authorityに記録しない。
4. GitHub同期済みSHAと対象CI receiptで実装の成功を確認する。検証できない場合は保全済み・未完了とする。
5. Plugin packageの両manifestとSkill一覧、ASDK参照を`npm run verify`で検査し、Code/PR経由で更新する。新しいBackend toolや追加課金基盤は導入しない。
6. pluginの現在のendpointとtools/listの再確認は、プラグインの再インストール・更新を行った後の別工程。Draft PRやpackage版変更だけで公開中のAppツールが変化したとは扱わない。

## 制限

Toolboxの実行はローカルcheckoutのread-only点検。canonical `main`への`save`、GitHub readback、cross-repo semantic mergeは別途既存の運用手順を経る。削除や移動、ignored/untrackedの上書き、decisionの採用・廃止、sessionの統合を自動実施しない。クラウド側の永続polling、D1、Durable Objectsを増やさない。
