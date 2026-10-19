---
name: memorizer-toolbox-routing
description: 道具箱 memorizer-toolbox のSkill、backup、検査、復元、workflow補助を使うときの責務境界と呼び出し方を定める。production v3正本のcharter/routingを常に優先する。
---

# 道具箱の利用

## 役割

**道具箱**はGitHub `sasa-sasa-ki/memorizer-toolbox` です。
正本はGitHub `sasa-sasa-ki/memorizer-data` であり、道具箱は正本を所有しません。

道具箱は主に:

- 正本の読解・context圧縮
- backup / verify / restore補助
- 検査
- workflow編成
- project初期化
- repository recovery
- receipt / packet生成
- bounded implementation補助

を担当します。

## 基本呼び出し

現行の代表入口:

```powershell
npm run skill -- list
npm run check
npm run skill -- canonical-backup --canonical ..\memorizer-data --output <path> --dry-run
npm run skill -- canonical-backup-verify <args>
npm run skill -- github-repository-recovery <args> --json
```

旧 `npm run tech` 等は互換入口であり、新規案内では `npm run skill` を優先します。

## 正本v3を優先

道具箱を使う前にMemorizer bootstrapで:

```text
VERSION
-> charters/charter.md
-> [workspace task] charters/workspace-charter.md
-> target current authority
```

を確定します。

道具箱内部に旧 `governance/constitution.md`、`INDEX.md`、`memory/records/` 等の前提が残っていても正本authorityとして採用しません。compatibility issueとして道具箱側を修正し、正本を旧構造へ戻しません。

## writeとbackup

道具箱が生成したbackup、receipt、cache、manifestは正本ではありません。

正本へmaterialな結果を保存する場合は `memorizer-canon-operations` の保存経路表を使い、current canonical branchへ反映します。

backupから復元する場合は、復元元manifest/hash、target Git state、current VERSION、current charterを照合してから適用します。backupを無条件にcurrent authorityへ上書きしません。

## Recall補助

道具箱のcontext圧縮や検索結果はMemoryと同じく補助情報です。過去文脈を復元する場合、current正本project/session/decisionとreconcileしてから採用します。

## Alias

`道具箱` は常に `sasa-sasa-ki/memorizer-toolbox` を指します。
