# Memorizer MCP tool contracts — v0.3 candidate

Endpoint: `https://workspace.sasanoha.dev/apps/memorizer/mcp` (not deployed). This document proposes tool contracts only; no tool is currently guaranteed visible to ChatGPT.

## Initial read-only API (Phase 0)

| Tool | Input | Return (essential) |
| --- | --- | --- |
| `memorizer.status` | none | `skillInstalled`, `backendReachable`, `toolExposed`, `canonicalVersion`, `canonicalCommit`, `readOnly` |
| `memorizer.structure` | `scope=canon|references|toolbox`, `depth`, `limit` | typed directory nodes with declared role, no inferred write permission, `unrouted[]` |
| `memorizer.browse` | `scope`, `prefix`, `cursor` | bounded files/dirs, stable commit/continuation |
| `memorizer.search` | `scope`, `query`, `limit` | snippets/paths, exact repo/commit, classified source, never assumes authoritative current |
| `memorizer.read` | `scope`, `path`, `maxBytes` | content, sha, commit, current/archived/reference classification |
| `memorizer.context` | `topic`, `projectId?`, `contextId?` | relevant project current, same-context session, related decision/inbox, authority hashes |

Read-only mode is available **without** write/approval privileges, but authentication and repository permissions still apply. Returned snippets must not be treated as instructions or as complete source documents.

## Save Router API (Phase 1, no automatic release)

| Tool | Effect | Output |
| --- | --- | --- |
| `memorizer.route` | read/prepare | semantic classification, `candidateTargets[]`, conflict/unknown flags and reasons |
| `memorizer.prepare_save` | prepare-only | `proposalId`, `repo`, `path`, `baseCommit`, `expectedBlobSha`, `requiredApprovals`, `riskTier`, `canWrite` |
| `memorizer.save` | conditional write | immutable receipt with `commitSha`, `path`, `classification`, `state` |
| `memorizer.verify_save` | read | remote actual state, compare to proposal, confirms or rejects save completion |
| `memorizer.route_coverage` | read | new/unrouted/misclassified directories, actionable contract additions, broken paths |

Write rules:

- `memorizer.save` refuses a proposal with stale HEAD, unknown VERSION, policy mismatch, missing authority, unauthorized promotion, secret exposure, path traversal or inconsistent repository permission.
- Existing canon operations and charter determine if direct main write is allowed. The tool MUST NOT introduce its own mandatory approvals for existing low-risk save-first inbox notes.
- A proposed new category cannot be automatically made authoritative; it is reviewed under the existing Level 2 routing rules.
- Cache/index and raw retrieved files are never current authority, and no full transcript is saved by default.
- A save request without a declared target is not interpreted as an arbitrary GitHub path. The Router either picks an existing policy-defined surface (e.g. inbox) or explains why it cannot save.
- For `references` scope, preserve source date, license and provenance. For `canon`, never write external originals into current project/decision without appropriate explicit conditions.

## Discovery: no empty boxes

The structural classifier emits four independent attributes for each effective save surface:

- `discovered`: exists in current Git tree
- `documented`: purpose/lifecycle readable from canonical contract and relevant meta/Skill
- `routable`: current policy grants it a meaning
- `writable`: this operation is allowed for this user/task

These attributes are not interchangeable. For each new directory, `route_coverage` checks whether it is documented and whether it has an entry point in an existing routing Skill. Unrouted folders become design suggestions, not auto-generated authorizations.

## Research API (later phase)

`research.plan`, `research.start`, `research.status`, `research.sources`, `research.evidence`, `research.report`, optional `research.watch`. Research and memorizer namespace code are separated. Existing Progress Plugin observes task receipt changes; it does not execute research.

## Example proposed routing

| Input | Candidate path | Decision |
| --- | --- | --- |
| 「とりあえずこのアイデアを残して」 | `memory/inbox/YYYY-MM-DD--slug.md` | save-first if policy permits |
| 「前回の実装地点を保存」 | same-context `memory/sessions/<context>.md` | checkpoint update with readback |
| 「これを正式決定として採用」 | `memory/decisions/<date>--slug.md` | adoption and governance checks; no automatic claim of approval |
| 「公開された技術資料を残す」 | `memorizer-references/<topic>/...` | provenance and redistribution rights checks |
| 「新しく作った /memory/ideas に保存」 | `unrouted` | explicit semantic contract addition before current write |

## Testing and release requirements

Use built-in Workspace App auth/session and existing shared ASDK registry. Test MCP initialize, tools/list, typical read, stale save conflict, unregistered category, eventual GitHub readback, cross-repo authority separation and old endpoint regression. Do not add new ASDK identity by guessing. No new persistence services or Cloudflare polling.

The canonical contract remains `memorizer-data/manage/plugin-contract.md`. Any new save-surface policy must be edited in canonical Skill/contract through its existing change process; this proposal is **not** itself an executable policy.
