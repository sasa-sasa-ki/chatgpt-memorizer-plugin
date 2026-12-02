---
name: memorizer-bootstrap
description: 佐々木さんとの各新規chat、記憶想起、継続作業、正本・project・inbox・session・decision参照の最短bootstrap。production v3のVERSIONと協働憲章を最初に確認し、Memoryだけに依存せず正本とreconcileする。
---

# Memorizer bootstrap

## Every-chat authority gate

正本は **GitHub `sasa-sasa-ki/memorizer-data` のcurrent canonical branch** です。

佐々木さんとの**各新規chat**では、最初の実質的な作業・継続・想起へ入るまでに必ず:

```text
GitHub main
-> VERSION
-> charters/charter.md
-> target current authority
```

を確認します。

現在のproduction baselineは `VERSION=3.x` です。v3では `charters/charter.md` を正本運用上の最上位human governanceとして扱います。platform / system上の規則と現在の利用者明示指示を上書きするものではありません。

作業場taskでは `charters/workspace-charter.md` を協働憲章と同一tierで追加します。

同一chat内ではremote `main` HEADが変化していないことを確認できる範囲で既読内容を再利用できますが、**新しいchatでは以前の読了を前提にしません**。

未知VERSIONまたはv3未満を読んだ場合は通常writeを止め、migration / recoveryとしてreconcileします。v1 routingへ通常運用を戻しません。

## 記憶を思い出すとき

「思い出して」「以前どうしたか」「続きを」「前の判断」「前回の状態」等では、ChatGPT Memoryや会話要約だけで答えません。

Memoryは検索hintです。少なくとも次を同時に確認します。

1. ChatGPT Memory / prior-chat context
2. GitHub正本のcurrent `VERSION` と `charters/charter.md`
3. 対象 `projects/<stable-id>/project.md`
4. 同一文脈のcurrent / latest `memory/sessions/`
5. 関連する `memory/inbox/` の未確定記録・横断handoff（関連するものだけ）
6. 関連する採択済み `memory/decisions/`
7. current operational stateが必要ならGitHub / 作業場 / 外部実装の実状態

inboxは「記録済みの未確定情報」であり、採択済みのdecisionやproject current authorityではありません。話題、関連project、日付で必要なものだけ参照し、全件読込みは不要です。

Memoryと正本が食い違う場合、現在の利用者明示指示と正本current authorityを基準に意味をreconcileします。正本で確認できる内容をMemoryだけから確定しません。

## v3 target routing

- profile current: `profile/current.md`
- profile change history: `profile/changes/`
- project / work current: `projects/<stable-id>/project.md`
- lightweight observation / provisional note / cross-context handoff / autonomous capture: `memory/inbox/`
- Sasanoha/先生の共同記憶（確認後の代行保存）: `memory/sasanoha/README.md`、`notes/`、`discoveries/`、`letters/`。個人記憶の複製ではなく、`projects/hojosan/`が継続管理を所有する。
- ongoing context / checkpoint / handoff / resume: `memory/sessions/`
- adopted long-term decision: `memory/decisions/`
- unresolved reusable problem: `memory/problems/`
- verified cause / solution knowledge: `memory/incidents/`
- large migration / integrity closeout: `memory/reports/`
- non-current provenance: `memory/archive/`
- schema / lifecycle / Plugin contract: 必要時だけ `manage/`

`README.md` と `STRUCTURE.md` は説明用であり、通常routingのauthority gateにはしません。

## Session fast route

継続中の同一文脈がある場合:

```text
charter
-> project/work current authority
-> same-context session
-> related inbox / decision only when needed
-> actual state when needed
```

sessionはchat単位ではなくcontext単位です。新しいchatでも同一文脈の継続なら既存sessionを更新します。

## Inbox fast route

「とりあえず記録」「一旦保存」「メモして」等の軽い保存指示は、他の正式保存先が指定されない限り`memory/inbox/`へ簡潔に保存します。独立したsessionやdecisionを儀式的に新設しません。

会話中に将来の設計・判断・再開に継承価値がある発見を確認した場合は、協働憲章に統合された自律正本記録方針に従って個別承認を待たず記録できます。ただし推測・未確定情報を承認済み事項に昇格させません。

保存と昇格を別操作として扱い、保存には重要度評価・分類審査・広範囲の検査を要求しません。実際に保存できなかった場合は保存済みと報告しません。詳細は`memorizer-canon-operations`を参照します。

## Alias

正本側のalias authorityはcurrent charterです。Pluginは同じaliasをbootstrap hintとして持ちます。

- 正本 -> `sasa-sasa-ki/memorizer-data`
- 資料庫 -> `sasa-sasa-ki/memorizer-references`
- 実験場 -> `sasa-sasa-ki/memorizer-sandbox`
- 道具箱 -> `sasa-sasa-ki/memorizer-toolbox`
- 素材所 -> `sasa-sasa-ki/memorizer-assets`（素材原本とライセンス。memorizer-assets-routing）
- 作業場 -> local `@workspaces`
- 作業場コア -> `sasa-sasa-ki/workspace-core`
- workspace-ci -> `sasa-sasa-ki/workspace-ci`

literal repository名、path、command、schema identifierは必要時に原表記を維持します。

## 保存先

正本へ保存するときは `memorizer-canon-operations` を使います。

資料庫は `memorizer-references-routing`、道具箱は `memorizer-toolbox-routing`、作業場route選択は `memorizer-workspace-access-routing` を使います。

## 中断・再開

timeout、tool interruption、executor切替、handoff後は:

```text
VERSION / charter
-> target current authority
-> same-context session / relevant inbox
-> latest receipt / actual state
-> current user instruction
-> nextSafeAction
```

の順でreconcileします。

mutation結果が不明な場合は同じwriteを即時反復しません。
