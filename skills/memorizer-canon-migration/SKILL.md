---
name: memorizer-canon-migration
description: production正本v3から将来の新schema/versionへdirectory、authority、routing、lifecycleを無損失移行するときの再利用可能なmigration Skill。
---

# 正本 migration 共通規則

正本はGitHub `sasa-sasa-ki/memorizer-data` です。migrationでも最初にcurrent `VERSION` と `charters/charter.md` を読みます。

現在のproduction baselineはv3です。過去v1はnormal routingではなくGit履歴・archive・既存migration reportから復元します。

## 原則

1. データ損失を許容しない。
2. source branch / commit / treeを固定する。
3. source snapshotまたは同等の復元経路を確保する。
4. target構造をmigration途中の都合で再設計しない。
5. file数ではなくsemantic coverageを検証する。
6. current charterの意味を失わせない。
7. Plugin / Skillをcurrent VERSIONとtarget VERSIONの両方を扱える状態にしてからVERSIONを切り替える。
8. old compatibility撤去はtarget E2E確認後の別工程とする。
9. migration中もsession / decision / project currentの責務を混同しない。

## branch方針

rehearsalは専用branch / sandboxで行えます。

本番正本の通常保存はcurrent canonical branchへ直接行います。別branchを使うのは佐々木さんが明示した場合、並行変更隔離が必要な場合、またはrehearsalそのものの場合だけです。

cutoverは可能ならfast-forward可能な履歴として準備し、remote current stateを直前にreconcileします。

## Mapping

各source情報を最低限次へ分類します。

- moved
- merged
- archived
- intentionally-not-current

`deleted` を通常分類にしません。固有情報の復元元を失わせません。

## 検証

- physical coverage
- semantic coverage
- authority coverage
- routing coverage
- session continuity coverage
- provenance coverage
- Plugin bootstrap / save / recall coverage

## VERSION cutover

target VERSIONを設定した後:

1. new-chat bootstrap
2. charter gate
3. project / session / decision routing
4. save routing
5. Memory + 正本 recall
6. alias
7. recovery path

をE2E確認してから完了扱いにします。

一回限りのversion-specific migration Skillはcutover完了後にretireし、恒久規則だけ本Skillへ残します。
