---
name: memorizer-assets-routing
description: 素材所のフリー素材探索・ライセンス確認・収集・プロジェクトへの流用を管理する。
---

# 素材所（memorizer-assets）

正本の現行憲章を優先する。素材所は `sasa-sasa-ki/memorizer-assets`、作業場では `@memorizer/memorizer-assets`。資料庫（外部知識）・美術室（デザイン候補）・正本（採用判断）とは独立した非正本の実ファイル保管庫である。

## 参照・検索

- 先に素材所の `catalog.json` を確認する。カタログの各コレクションに原典、作者、ライセンス、取得版、利用条件、素材ファイルとSHA-256を記録する。
- 新しいMCPが実露出している場合は `memorizer.search(scope=assets)` / `memorizer.read(scope=assets,path=catalog.json)` を利用する。remote_readはカタログ、README、ライセンス等のUTF-8メタデータを読む。ローカルの検索結果をremote最新と混同しない。
- scope=assets が未露出なら、既存Workspace Appの `@memorizer/memorizer-assets` における `node scripts/assets.mjs search <検索語>`、またはGitHub connectorでカタログを参照する。素材ファイル本体は作業場からコピーし、バイナリを文章保存ツールに通さない。
- `memorizer.refresh(scope=assets)` か `memorizer.git(scope=assets,operation=repository.sync-main)` が実露出していれば同期を登録し、receiptを確認する。未露出なら既存workspace-core repository.sync-mainを使用。dirty/ahead/diverged/非mainを勝手に上書きしない。

## 収集と再利用

1. 配布元の原典と実際のライセンスを確認。無料で利用できることと、素材そのものを再配布できることは別。商用・改変・再配布・帰属表示の条件を確認する。
2. 再配布可の素材を作業場の該当category（icons/fonts/images）へ保存。ライセンス不明、再配布禁止、第三者権利が不明な素材は収録しない。AI生成を依頼されていない素材収集では配布元の既存素材を使用。
3. 原本の著作権表示とライセンスを保ち、catalog.jsonを同時更新する。ハッシュによる重複・改変検査。OFLの単体販売禁止、予約名、CC BYの帰属表示等を守る。
4. `npm run check` を確認し、意図した差分のみGit commit/push。正式CIはworkspace-ci。remote/localのHEADと素材の利用条件を確認する。generic memorizer.save/remote_saveで素材所を直接編集しない。
5. 流用先には必要な原本のみと適用ライセンス・帰属情報をコピーする。正本へ素材を自動昇格させない。private repoでもライセンス条件を免除しない。

大量収集時は版固定、サイズ、重複、再配布条件を小分けに確認する。未取得・取得失敗を収録済みと報告しない。
