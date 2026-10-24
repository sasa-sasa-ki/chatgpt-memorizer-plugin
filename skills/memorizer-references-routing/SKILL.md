---
name: memorizer-references-routing
description: 資料庫 memorizer-references へ技術資料・外部資料・設計referenceを保存し、後から復元・参照するときに使う。正本との境界を維持する。
---

# 資料庫の保存・復元

## 役割

**資料庫**はGitHub `sasa-sasa-ki/memorizer-references` です。
正本はあくまでGitHub `sasa-sasa-ki/memorizer-data` であり、資料庫は非正本です。

資料庫へ置けるもの:

- 技術資料
- architecture / design reference
- TypeScript / Node.js / Cloudflare等の再利用知識
- 外部serviceの調査資料
- compatibility specification
- asset / 仕様資料
- 正本から分離した一般化可能な技術知識

置かないもの:

- project current state
- profile current
- human governance
- 採択済みdecisionのcurrent authority
- Secret / credential

## 保存

保存前に:

1. 正本へ置くべきcurrent情報でないことを確認する。
2. source URL / source repository /取得日/関連commit等、復元に必要なprovenanceを可能な範囲で残す。
3. 同一情報を正本と資料庫の二重authorityにしない。

通常の資料庫保存もcurrent branchへ直接行い、PRを作るためだけのbranchは作りません。大量migration等はmanifestでsource commitとblob対応を残してよいです。

価格、plan、version、提供状況など時間で変化する情報は、保存時点のreferenceとして扱い、現在値のauthorityにはしません。

## 復元・再利用

資料庫から情報を戻すとき:

1. exact path / commit / provenanceを確認する。
2. time-sensitive情報は現在値を別途検証する。
3. 資料庫本文をそのまま正本current authorityへ昇格しない。
4. 正本へ採用する必要がある場合は、現在の利用者指示とcharterを確認し、適切なproject / decision / profile等へ意味を変換して保存する。
5. 元資料のprovenanceは失わない。

資料庫の欠落・削除から復元する場合はGit履歴、migration manifest、既知blob SHA、正本内の参照linkを使ってsourceを特定します。

## Alias

`資料庫` は常に `sasa-sasa-ki/memorizer-references` を指します。


## 資料庫の整理・出典点検

`LIBRARY-GUIDE.md` を分類基準として読み、Toolbox `audit:surfaces` でread-onlyの出典・リンク・分類候補を列挙できる。機械的な `source-provenance-review` はHTTP(S)リンク不足の候補であり、出典の不存在や資料の無効を断定しない。スナップショットの日時、原典と解説、使用ライセンス、GitHubの現行状態を確認し、整理に必要なもののみ変更する。資料庫の記録から正本decisionへ自動昇格しない。
