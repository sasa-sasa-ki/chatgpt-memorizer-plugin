---
name: memorizer-workspace-access-routing
description: 佐々木さんがlocal @workspacesの参照・変更・検証・再開を求めたとき、production v3憲章をgateにWorkspace App / workspace-coreのdirect semantic routeを優先し、Issue v2をfallbackとして扱う。
---

# Workspace access routing

このSkillは作業場への到達routeを選ぶためのoverlayです。正本、`memorizer-bootstrap`、`workspace-core` のauthorityを置き換えません。

## Authority gate

作業場taskでは最初に:

```text
GitHub memorizer-data main
-> VERSION
-> charters/charter.md
-> charters/workspace-charter.md
-> task/project current authority
-> observed local actual state
```

を使います。

Workspace Plugin / Workspace App自身のtaskでは必要に応じて:

- `projects/workspace-plugin/project.md`
- `projects/workspace-core/project.md`
- 関連projectのsame-context session

も確認します。

旧 `governance/*` や `projects/active/*/data.md` をnormal routingへ使いません。

## Preferred route

現在の通常優先順:

```text
Normal Chat
-> verified Workspace App / Development Toolkit semantic tools
-> workspace-core Action Contract / durable action
-> local @workspaces
```

実際に露出しているdirect semantic routeを優先します。過去chatで使えたという理由だけでavailabilityを仮定せず、必要なaction familyをcurrent tool discovery / contractで確認します。

## GitHub Issue v2

Issue v2はdirect routeが利用できない場合のdurable fallback / recovery routeとして保持します。primary routeとして固定しません。

利用時:

- submitは一度だけ
- task / issue / receipt IDを保持
- mutation uncertaintyではactual stateをreadbackしてからretry
- stale unclaimed commandを重複発行しない

## Work / RDC

- ChatGPT Workへ暗黙移行しない。利用は佐々木さんの明示依頼がある場合だけ。
- RDC / Desktop Commander Remoteをautomatic fallbackにしない。
- workspace-ciを標準CI planeとし、GitHub Actionsを通常CIへ自動代替しない。

## Evidence classification

- semantic meaning / project state -> Memorizer正本
- GitHub repository / PR / remote commit -> GitHub actual state
- local dirty tree / process / runtime / GPU / installed capability -> verified workspace actual state
- local semantic mutation -> workspace-core / Workspace App action
- CI -> workspace-ci
- session continuity -> `memory/sessions/`

これらを一つのauthorityへ潰しません。

## Route failure

routeが失敗した場合:

1. transport / auth / action / target stateのどこで失敗したか分離
2. receipt / task / commit等の識別子を保持
3. mutation uncertaintyはactual stateを確認
4. 次のverified routeへ切替
5. WorkやRDCを自動escape hatchとして使わない

## Sessionとの連携

長い作業場taskはsame-context sessionへ開始時点から記録します。route変更、checkpoint、timeout、handoffも同じcontextなら同じsessionを更新し、`nextSafeAction` とactual stateを残します。
