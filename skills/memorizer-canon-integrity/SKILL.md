---
name: memorizer-canon-integrity
description: production v3正本の全体監査、重複排除、構造整理、branch比較を行うrepository-wide Skill。current tree、session continuity、routing、broken link、provenanceを実状態で検証する。
---

# 正本 integrity audit

## 基準

正本はGitHub `sasa-sasa-ki/memorizer-data` のcurrent canonical branchです。最初に `VERSION` と `charters/charter.md` を確認します。

通常監査のproduction baselineはv3です。v1はGit履歴・archive・migration provenanceとしてのみ扱い、current surfaceへ戻しません。

## v3最低監査

- rootが `AGENTS.md / README.md / STRUCTURE.md / VERSION` と必要なrepository補助物を中心に簡潔
- `charters/` がhuman governanceの入口
- `manage/` がschema / lifecycle / Plugin contract
- `profile/current.md` がcurrent authority
- `projects/<stable-id>/project.md` がstable path
- lifecycle変更でproject directoryが動かない
- `memory/sessions/` がcontext-continuousで、同一contextのfile乱立がない
- raw conversation transcriptをsessionへ保存していない
- adopted decisionとsession進捗を混同していない
- old `governance/`, `INDEX.md`, `NOW.md`, `memory/records/`, lifecycle project directoryをcurrent routingへ再導入していない
- rehearsal mock / stale compatibility / obsolete temporary routingがcurrent treeへ残っていない

## COMPLETE判定

repository-wide cleanupをCOMPLETEと呼ぶには、少なくとも:

- default/canonical branchの完全treeを列挙
- relevant branchを列挙・比較
- current authorityのbroken relative linkを確認
- project current entryを物理pathと照合
- sessionの同一context重複を確認
- duplicate / stale compatibility / empty shellを分類
- alias / Plugin contract / save routingを確認
- targeted validationを実施

を満たします。

検索結果だけで完全性を証明しません。

## 整理原則

- root入口を増やさない
- alias専用registryを増やさない
- validator/tool/scriptを正本へ戻さない
- 実行物は道具箱または実装repositoryへ置く
- referencesは資料庫へ置く
- historical wordingはarchive / Git履歴 / migration provenanceで保持する
- current authorityへchronologyを積まない
- 同一context sessionをcheckpointごとに分裂させない

quiet directoryは即削除せず `dormant-principle / operational-gap / redundant-mechanism / retired-mechanism` を区別します。

## 完了時

大規模migration / integrity作業は必要に応じて `memory/reports/` にcloseoutを残します。軽微な監査をreport作成のためだけに肥大化させません。


## 正本v3・資料庫のread-only横断監査

既存の `memorizer.structure` と `memorizer.route_coverage` は構造発見、Toolboxの `npm run audit:surfaces` は既存ファイル群の機械的な分類候補抽出に使う。

- `projects/*/project.md`: ID・kind・state・nextSafeAction・相対リンクを検査。
- `memory/decisions/`: 採択状態が明示されない文書をreview候補にする。表記揺れを未採択の証明にしない。
- `memory/sessions/`: 同一slugは重複文脈の可能性だけ示す。内容と並行作業を照合する。
- `memory/inbox/`: 候補を無断でdecision/projectへ昇格させない。
- `memorizer-references/`: 出典URL、相対リンク、新規分類候補を確認。

出力 `remoteVerified:false` はローカル観測を意味する。現行GitHub main・正本・作業場のactual stateと突き合わせるまでauthorityを更新しない。 `complete:false` を全件監査と呼ばない。自動移動・削除・採用・ignoreはしない。実行物はToolbox側に置き、正本へ複製しない。
