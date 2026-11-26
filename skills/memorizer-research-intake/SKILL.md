---
name: memorizer-research-intake
description: ささのき教授を含む共同研究者の論文・書籍・仕様・デザイン参照・リンクを資料庫へ出典付きで保存し、実際の保存を確認する。
---

# 共同研究者の資料受入

2026-11-26の利用者依頼に基づき、教授（ささのき）、先生、ささのは等が同じ資料庫を利用する。既存の権限だけを用いる。収集者名は自己申告であり認証主体の証明ではない。

1. 正本VERSION・憲章と資料庫の LIBRARY-GUIDE.md、[教授向け案内](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/meta/sasanoki-research-intake.md) を確認する。
2. 論文・書籍・技術資料は既存の主題別書棚、リンク集は sources、時点依存は snapshots、デザイン参照は design。採用候補のUI実体・比較HTMLは美術室へ。新しい書棚を機械的に作らない。
3. 同じURL/DOI/題名の既存資料を検索し、補足を優先。収集者、収集日、種別、確認状態、要約、関連性、制約、出典タイトル・公開URL・著者/版/頁/DOI等・確認日を残す。観測と解釈を分離し、未確認は明示する。
4. 全文転載、秘密情報、認証付きURL、第三者の非公開素材は保存しない。原典の公開範囲・権利・書誌を実際に確認する。
5. 優先経路は memorizer.remote_read（正本・資料庫のmain HEAD、既存版）→ memorizer.remote_save(scope=references,intent=reference,path,content,expectedHead,canonicalHead,requestId) → memorizer.remote_status。新規はcreate-only、更新は最新expectedRevision。verifiedRemote=trueかつ本文照合で完了。
6. MCP未露出時は許可されたGitHub経路で資料庫mainへ保存し読み戻す。作業場利用時は道具箱 scripts/reference-intake.mjs の prepare / save（JSON引数）も選べる。利用不能なら資料カードを提示し、未保存と明示して引き継ぐ。
7. 保存資料は非正本であり、採択・project current・恒久方針に自動昇格しない。保存報告は資料名、分野、GitHubリンク、実際の保存状態。会話外の常時監視・教授への通知・既読は保証しない。
