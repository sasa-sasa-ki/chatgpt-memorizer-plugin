---
name: memorizer-canon-operations
description: 正本v3の読み書き、保存先判定、軽量inbox・自律記録、session継続、decision lifecycle、project/profile/problem/incident/report保存を一貫して扱う。明示された保存はcurrent canonical branchへ直接反映しreadbackする。
---

# 正本運用Skill

## Authority

最初に `memorizer-bootstrap` を適用し、GitHub `sasa-sasa-ki/memorizer-data` のcurrent `VERSION` と `charters/charter.md` を確認します。

通常保存はcurrent canonical branchへ直接行います。PRを作るためだけのbranchは作りません。別branchはmigration rehearsal、並行作業隔離、または佐々木さんの明示指示がある場合だけ使います。

利用者が「保存して」「正本に記録して」と明示した場合、後回しの予定やMemory登録へ置き換えず、意味に合う正本surfaceへ保存します。

## v3 保存経路表

| 意味 | 保存先 |
| --- | --- |
| 現在のprofile | `profile/current.md` |
| profileの長期的変更履歴 | `profile/changes/YYYY-MM-DD--<slug>.md` |
| project / work current state | `projects/<stable-id>/project.md` |
| 軽量メモ / 未確定の発見 / 仮説 / sessionに依存しないhandoff / 自律記録 | `memory/inbox/YYYY-MM-DD--<slug>.md` |
| 同一文脈の継続状態 / checkpoint / handoff / resume | `memory/sessions/YYYY-MM-DD--<stable-context-slug>.md` |
| 採択済みの長期判断 | `memory/decisions/YYYY-MM-DD--<slug>.md` |
| 未解決で再利用価値のある問題 | `memory/problems/<id>.md` |
| 検証済みの原因・解決知識 | `memory/incidents/<id>.md` |
| 大規模migration / integrity closeout | `memory/reports/<id>.md` |
| currentではないprovenance | `memory/archive/` |

未採用surfaceを推測で作りません。新surfaceが必要なら、先にこのSkillと正本のPlugin contractへ責務境界を追加します。

## Inbox lifecycle — lightweight, save-first

`memory/inbox/` は、採択済みの判断やsessionの記録が適合しない、独立した発見・気付き・着想・観測・未確定情報・横断的handoffの保管先です。`memory/inbox/meta.md` の最小規約に従います。

### 利用者指示による保存

- 「とりあえず記録」「一旦保存」「メモして」「ひとまず残して」等の軽い保存指示では、別の正規保存先が明示されていない限り、重要性の審査を挟まずinboxへ保存する。
- 「decisionに記録して」「sessionを継続して」など対象が明示されている場合は意味上の責務と既存規則を優先する。
- 軽い記録のためだけにproject、work、session、decisionを新設しない。

### ChatGPTによる半自動記録

- 既存憲章の「継承価値による自律正本記録方針」で認められる将来再利用可能な発見、仮説、横断的な設計知見、小さな重要変化を見つけた場合は、個別の明示承認なしでinboxに記録してよい。
- 重要度の採点を機械的に追加しない。ただし何を残すかは将来価値と重複有無から判断し、雑談や低価値な断片を増やさない。
- 利用者が保存を望まない場合は自律記録しない。確認済み事実と利用者の発言とAIの仮説を明示的に分離する。
- 会話中に実行可能なGitHub操作として保存する。常時監視や非同期保存が実行できると誤認させない。

### 記録・想起・昇格

- filenameは `YYYY-MM-DD--<slug>.md`。タイトル、記録日、状態、出所、要点を最小構成とする。関連project、継承価値、未確定事項、`nextAction`は任意。
- 会話全文はコピーしない。重複時は既存記録を補足・参照する。索引や大規模検証を保存の前提にしない。
- 後から関連inboxだけを探し、current authority、session、decisionと照合する。無条件に全件ロードしない。
- inboxに存在することは採用・承認・検証を意味しない。profile、project、policy、decisionへの正式昇格には各domainの既存条件を適用する。
- 昇格後は元記録から参照先を記し、無言の削除をしない。同じ情報を複数surfaceの独立したcurrent authorityにしない。
- 旧 `memory/archive/memory/inbox/` はhistoryであり、全件自動移植しない。

## Session lifecycle — context continuous

`memory/sessions/` はraw transcriptではなく、**一つの継続した会話・作業文脈**のoperational recordです。

### 開始

実質的な複数turn作業、project/workの継続、再開可能性のある調査・実装を開始した時点でsessionを作ります。作業終了時まで待ちません。

単発の軽い質問や将来参照価値のない雑談だけでは作成しません。

### 継続

sessionの境界はchatや日付ではなく意味上のcontextです。

- 同じcontextなら同じchat内で同じfileを更新する。
- 別chatへ移っても明確に同じcontextの続きなら同じfileを更新する。
- 日付が変わっても同じcontextならfilenameを日ごとに分割しない。
- checkpoint / handoff / timeout / resumeのたびに別fileを増やさない。
- 独立した目的へ分岐した、または元contextを閉じた場合だけ新sessionを開始する。

filenameの日付はcontext開始日を固定します。

### 内容

compactに維持するもの:

- context / goal
- related project / work
- started / updated
- completed
- current observed state
- unresolved
- related decision
- checkpoint / handoff
- `nextSafeAction`

必要なchronologyは同じfile内へ節目単位で追記します。会話全文を保存しません。

`project.md` はcurrent stateを所有し、sessionは継続過程を所有します。

## Decision lifecycle

`memory/decisions/` は従来どおり、**採択済みの長期判断**を独立して保存します。

decisionへ保存するもの:

- 採用した方針・設計・運用判断
- 将来の選択を拘束する重要な決定
- 後から「なぜそうしたか」を説明する必要がある判断

保存しないもの:

- 検討途中の候補
- 一時的な思いつき
- 単なる進捗
- project current stateそのもの

decisionが成立したら、必要に応じて:

1. decision recordを作る。
2. same-context sessionから参照する。
3. project/workのcurrent stateへ結果だけ反映する。

後で判断を覆す場合、過去decision本文を現在形へ書き換えず、新しいdecisionを作ってsupersede関係を記録します。

## project と work

- `kind: project`: 独立した目的・継続責務・current stateを持つ長期追跡単位。
- `kind: work`: project化するほどではないが、複数step・再開点を持つ一連の作業。

domain属性やrepository有無だけで `kind` を決めません。

`project.md` へdecision、checkpoint、chronologyを積み続けません。

## problem -> incident

```text
qualifying unresolved issue
-> memory/problems/
-> investigate / fix / workaround
-> verify
-> memory/incidents/
```

problemは未解決状態、incidentは検証済み知識を所有します。短い一時エラーを儀式的に保存しません。

## profile

本人が明示した長期的profile変化だけをcurrentへ反映します。必要なら同じ変更系列で `profile/changes/` に短い差分記録を残します。AI推測だけでcurrentを変更しません。

## Save procedure

1. GitHub remote `main` / current HEADと `VERSION` / charterを確認。
2. 保存先をこのSkillの表から一つ選ぶ。inboxの軽量保存時は過剰な確認で遅延させない。
3. target current fileと、意味上必要なproject/session/decisionをreadback。
4. concurrent changeやMemoryとの差異をsemanticにreconcile。
5. current canonical branchへwrite / commit / push。
6. remoteをreadbackして反映を確認。
7. 意味上必要な場合だけ companion surfaceを更新する。

同じ情報を複数surfaceへcurrent authorityとして重複保存しません。

local checkoutを更新しても、それだけで正本保存完了とは扱いません。

## Recallとの関係

過去文脈を思い出して保存・更新する場合、`memorizer-bootstrap` のMemory + 正本reconciliationを先に行います。Memoryだけを根拠にsessionやproject currentを上書きしません。inboxも必ず候補・暫定として扱い、採択済みdecisionと混同しません。
