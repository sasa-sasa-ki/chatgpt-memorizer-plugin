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

## 教授単独の研究モード（2026-12-01）

「調べておいて」「資料庫に集めておいて」「論文・文献を探して」といった自然言語依頼を、調査・保存・読戻しまでの依頼として扱う。ささのはからの委託は当面保留。新規 research_* MCP が未配備でも、既存 Memorizer と利用可能な Web 調査機能で進める。教授は会話で明示された調査範囲を超えて実装、GPU操作、課金を行わない。

- 正本と資料庫の現行案内 meta/sasanoki-research-intake.md の「教授単独の自然言語研究モード」を読む。依頼の主題・目的・対象範囲・成果を短く定める。件数指定がなければ初回最大5件の公開一次資料を目安とする。
- 既存資料を題名・DOI/arXiv・URL・関連語で検索し、重複候補はremote_readで確認する。公開原典を実際に読み、観測と考察、適用条件を分ける。非公開情報を外部検索へ送らない。
- 最初の有用な資料から小分けに保存する。正本main HEAD、資料庫main HEAD、対象revisionを照合して既存のremote_saveを使う。remote_statusのverifiedRemote=trueと本文読戻しまで行う。Task IDを保存し不明な書込を盲目的に再実行しない。
- 複数回の研究は既存書棚の安定slugの研究ノートに依頼概要・資料への相対リンク・未確認事項・次の研究・collecting/held/completedを記録し、最新revisionで追記する。復帰時は同じノートを読み直す。
- 例：「Bridge Engineの最適化資料を資料庫に集めておいてください」→ Virtual Bridge Runtimeの現行project情報とai/runtimes/の既存資料を確認し、CUDA Graph、prefill/decode、KVキャッシュ、attention、メモリ転送、GPU負荷と品質評価などの公開原典から関連性の高いものを収集する。GPU世代・VRAM・精度・モデル・比較条件を区別し、適用可否は未検証の仮説として残す。
- 保存不可なら資料カード・未保存の理由・次の研究を提示し、完了を装わない。報告は実際に保存した資料名・リンク・要点・残件。会話外の継続実行やDotsでの利用可否は実際のホスト機能と権限に従う。定期実行は本人が明示した場合に限る。
