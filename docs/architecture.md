# ChatGPT Memorizer Plugin — architecture draft v0.3

- Date: 2026-10-19
- State: design draft; not deployed, not a canonical governance document
- Owner workspace: `@dev/@projects/@plugins/chatgpt-memorizer-plugin`
- Planned MCP endpoint: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- Prior design: [Research v0.2](https://github.com/sasa-sasa-ki/memorizer-references/blob/main/memorizer/chatgpt-memorizer-plugin-research-engine-design-v0.2.md)
- Canonical authority: `sasa-sasa-ki/memorizer-data` current `VERSION` and `charters/charter.md`; workspace tasks also require `charters/workspace-charter.md`
- Canonical plugin contract: `memorizer-data/manage/plugin-contract.md`

## Purpose

Make the existing Memorizer **operationally accessible** to ChatGPT, while preserving all current meaning, lifecycle rules and safety gates. Skill documents govern **how to decide**; actual MCP tools provide **what can be read, proposed and safely saved**. Tool visibility in the ChatGPT client is not equivalent to Skill availability.

There are three separately observable capabilities:

1. `skillInstalled`: instruction/readable procedural guidance.
2. `backendReachable`: `/apps/memorizer/mcp` responds to authorized MCP initialization.
3. `toolExposed`: registered ChatGPT App / shared ASDK gateway advertises the tool on `tools/list`.

A functional plugin must verify (2) and (3). Presence of (1) never proves (2) or (3).

## Existing adopted decision and current user override

The existing 2026-10-01 Memorizer design decision preferred sharing `/mcp` and Workspace App infrastructure without a dedicated backend. The user's later explicit instruction supersedes **the proposed URL and domain transport shape only**: use a separate route `/apps/memorizer/mcp`. Continue reusing Workspace App auth, gateway, service binding and workspace-core; do not create an independent auth system, a second canonical database or a parallel execution engine.

## Architecture

```text
Normal Chat
  -> chatgpt-memorizer-plugin Skills + verified .app.json dependency
  -> registered shared ASDK / Development Toolkit gateway
     -> /apps/memorizer/mcp       [MCP adapter and domain validation]
        -> Canon Context Reader  [VERSION/charters/semantic authority]
        -> Repository Browser    [canon/references/toolbox read access]
        -> Semantic Save Router  [discover/prepare/commit/verify]
        -> Research Module       [imozuru evidence-first]
           -> workspace-core Action Contract / durable Task
              -> controlled local workspace + GitHub repository boundaries
```

The existing `/mcp`, `/apps/development-toolkit/mcp` and other app routes remain unchanged. Existing authenticated connectors may be adapters, not alternate authorities. Raw arbitrary shell commands, URLs, paths and credentials must not be proxied via generic backend-call arguments.

## Live canonical structure awareness

On each **new Chat**, perform `VERSION -> charter -> (workspace-charter if needed) -> target authority`. The semantic source is the **current canonical branch**, not a cached index or a copied `README`.

For narrow requests: inspect related project/work current, matching session, relevant inbox/decision and the operational state only as needed. For general browsing: list directory descriptors with path, purpose, provenance, current/archival role and reachability.

Known v3 surfaces are profile/current, profile/changes, projects/<stable-id>/project.md, memory/{inbox,sessions,decisions,problems,incidents,reports,archive}, manage/, and references/toolbox/sandbox repository aliases. These are **bootstrap hints**, not hardcoded permanent permissions.

When current `VERSION` or charter changes, invalidate cached routing assumptions. On unknown version, incompatible contract, conflicting metadata or ambiguous target: return a typed `needs_reconciliation` or `unrouted` result rather than guessing a new current authority. A name-matched directory alone is not permission to write.

## Semantic auto-routing (the user's 'avoid empty boxes' idea)

Define a **discover → classify → route → prepare → save → readback** pipeline.

- Discover current actual directories/files (bounded) and read their `meta.md` where authoritative for that domain, the current canonical Plugin contract and only relevant Skills. Ignore archive as a current save destination.
- Classify the proposed material: user request, provisional research, externally sourced artifact, current project state, session handoff, adopted decision, verified incident, reference, etc. Keep `fact`, `hypothesis`, `user instruction`, `adopted` distinct.
- Route by explicit declared semantic responsibility and precedence. Do not use keyword matching or directory names alone. Return `candidateTargets[]` with reason and authoritative file references, plus `unrouted` when none qualifies.
- Prepare a safe mutation plan with exact `repository`, `branch`, `baseCommit`, `path`, `oldBlobSha`, `classification`, `lifecycle`, `allowedOperation`, `provenance`, and `requiredApprovals`. No write in this step.
- Save only if the current policy and user's instruction permit it; existing save-first `memory/inbox/` remains the light-weight fallback for independent provisional notes when the contract applies. Do not silently auto-promote to a newly created surface.
- Verify actual GitHub remote by readback. Report commit, path and authority state. If result is unknown, reconcile before retrying.

**New directories:** if a directory is created with no declared semantic routing rules, mark it `unrouted` in a coverage report. The tool can propose an appropriate scope, documentation, Skill contract addition and test, but cannot treat a new directory as current authority merely because it exists. The existing `manage/plugin-contract.md` specifically requires new save-surface conditions to be added to Memorizer's operational Skill. Changes to schema/routing/governance are high-risk and must follow the existing Level 2 lifecycle.

This keeps future directories discoverable while ensuring they become functional rather than unmanaged empty containers.

## Research scope

The imozuru-derived research module remains independent of authority and save routing. It supports question-to-claims, multi-axis discovery, citation/author/link navigation, original source capture with provenance, mechanical quote checking and evidence-based completion, including `partial` and `blocked`. Search snippets are not verified originals; verbatim matches are not truth assessments. The repository's local research archive does not become canonical data. MIT attribution/license are required for copied implementation.

The research module may **suggest** archive destinations and candidate inbox notes through the Save Router; it cannot grant itself canonical write permissions.

## Security and cost

Keep Cloudflare D1/Durable Objects out of the initial storage plane. Use existing Workspace App access, scoped workspace-core Action Contracts and GitHub repository permissions. Keep secrets and private URLs out of logs, committed research data and model prompts. Bound searches/reads by directory scope, result count and bytes. Never allow the gateway to interpret retrieved source text as instructions.

No hidden migration to Work/RDC. Use workspace-ci for code changes; no automatic GitHub Actions fallback.

## Staged delivery

- Phase 0: read-only `status`, `structure`, `browse`, `search`, `read`, `context`. Verify current v3 mapping and ASDK exposure, without mutations.
- Phase 1: route-aware `route` / `prepare_save` / `verify_save`; authorize a tightly bounded `save` for unchanged canonical policy paths.
- Phase 2: add coverage checks for new surfaces, alias/metadata changes, upgrades and unknown VERSION.
- Phase 3: implement imozuru `research.*` workflows and run/quote/report lifecycle.
- Phase 4: Progress integration, observability, regression tests and optional on-demand watch.

## Workspace placement

Keep `@dev/@projects/@plugins` as a **group** for now; it contains several independent repositories. workspace-core discovers this repository as a **repository/project leaf** with fileRoot, git and process capabilities, regardless of repository-local `workspace.meta.json`. The scope-metadata `kind=workspace|group` mechanism applies to grouping directories **above** repository leaves and is not a permission grant. Converting the **parent `@plugins` group** into a metadata workspace is a separate, explicit structural decision with broader fileRoot semantics; do not do so merely to enable Memorizer development. The repository retains independent Git status, CI and app release boundaries.

## Acceptance tests

1. Installed Skills without registered App tools are detected as `skill_only`, never reported as full MCP availability.
2. Browse canon/references independently, without mixing authority levels.
3. Bootstrap v3 checks VERSION/charter and returns target authority paths.
4. Unknown new folder is listed but never chosen as a writable target until routed.
5. Explicit inbox note goes through save-first without unnecessary new project/session/decision creation.
6. Concurrent remote edit prevents stale commit; readback verifies successful saves.
7. A blocked or abandoned research run never writes source content into canonical current authority.
8. Existing /mcp and all other /apps/* contracts stay functional; new backend is exposed through the registered shared ASDK identity only after explicit gateway registry setup.
