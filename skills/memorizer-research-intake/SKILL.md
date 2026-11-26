---
name: memorizer-research-intake
description: ささのき教授を含む共同研究者が収集した論文・書籍・仕様・デザイン参照・リンク・研究資料を資料庫へ出典付きで保存する。保存確認と資料庫・正本・美術室の境界を守る。
---

# 共同研究者の資料受入

佐々木さんの2026-11-26の依頼に基づく。教授（ささのき）・先生・ささのは等が同じ資料庫を利用する。実際に利用できる認可済み操作だけを使用する。収集者名は申告であり、権限や認証主体を示すものではない。

- 最初に正本VERSION・現行憲章、資料庫の LIBRARY-GUIDE.md と [教授向け案内](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/meta/sasanoki-research-intake.md) を確認する。
- 論文・書籍・史料・技術資料は既存の主題別書棚（ai, methods, languages, political-systems, platforms, case-studies等）へ、リンク集は sources、時点依存は snapshots、デザイン参照・観察は design。採用候補のUI実体・比較HTMLは美術室。新しい書棚を機械的に作らない。
- 同じURL/DOI/題名の資料を探し、既存資料への補足を優先する。通常の新規保存は安定slugのMarkdown。収集者、収集日、種別、確認状態、要約、関連性、制約、出典タイトル・公開URL・著者/版/頁/DOI等・確認日を短く残す。観測と自身の解釈を分離。未確認の資料は未確認と明記する。
- 資料の全文転載、秘密情報、認証付きURL、第三者の非公開素材等は保存しない。原典の公開範囲・権利・書誌を実際に確認する。公開URLの形式検査はアクセス確認や権利確認の代替ではない。
- 優先経路は memorizer.remote_read（正本・資料庫のmain HEAD、既存版）→ memorizer.remote_save(scope=references,intent=reference,path,content,expectedHead,canonicalHead,requestId) → memorizer.remote_status。新規ならcreate-only、更新なら最新expectedRevision。verifiedRemote=trueかつ内容照合で完了とする。
- 専用MCP未露出時は許可されたGitHub経路で資料庫mainへ保存し読み戻す。作業場利用時は道具箱 scripts/reference-intake.mjs の prepare / save（JSON引数）も選べる。どの経路も利用不能なら資料カードを提示し、未保存と明示して先生または佐々木さんへ引き継ぐ。権限を推測しない。
- 保存した資料は非正本。採択・project current・恒久方針に自動昇格しない。通常の保存報告は資料名、分野、GitHubリンク、実際の保存状態のみ。会話外での常時監視や教授への通知、本人の既読は保証しない。
