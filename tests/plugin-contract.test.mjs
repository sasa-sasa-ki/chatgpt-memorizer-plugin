import assert from "node:assert/strict";
import {test} from "node:test";
import {readFile} from "node:fs/promises";
const read=async path=>readFile(path,"utf8");
test("eight original guidance skills remain bundled",async()=>{
  for(const slug of ["memorizer-bootstrap","memorizer-canon-operations","memorizer-session-checkpoints","memorizer-references-routing","memorizer-toolbox-routing","memorizer-workspace-access-routing","memorizer-canon-integrity","memorizer-canon-migration"]){
    const body=await read(`skills/${slug}/SKILL.md`);
    assert.ok(body.includes(`name: ${slug}`));
  }
});
test("routing skill separates local follower from remote authority",async()=>{
  const body=await read("skills/memorizer-mcp-routing/SKILL.md");
  assert.ok(body.includes("verifiedRemote:false"));
  assert.ok(body.includes("GitHub"));
  assert.ok(body.includes("prepare-only"));
});
test("plugin package binds only a verified ASDK identity",async()=>{
  const app=JSON.parse(await read(".app.json"));
  assert.match(app.apps.memorizer.id,/^asdk_app_/);
  assert.equal(app.apps.memorizer.required,true);
});

test("Sasanoha shared memory keeps the charter while enabling ordinary direct saves",async()=>{
  const bootstrap=await read("skills/memorizer-bootstrap/SKILL.md");
  const canon=await read("skills/memorizer-canon-operations/SKILL.md");
  const routing=await read("skills/memorizer-mcp-routing/SKILL.md");
  for(const role of ["sasanoha-note","sasanoha-discovery","sasanoha-letter"]){
    assert.ok(routing.includes(role),`missing routed role ${role}`);
  }
  assert.ok(bootstrap.includes("memory/sasanoha/README.md"));
  assert.ok(canon.includes("projects/hojosan/project.md"));
  assert.ok(canon.includes("下書き"));
  assert.ok(routing.includes("prepare-only"));
  assert.ok(routing.includes("2026-11-12"));
  assert.ok(routing.includes("memorizer.save"));
  assert.ok(routing.includes("memorizer.git"));
  assert.ok(routing.includes("memorizer.task_status"));
});

test("Concept Yard remains local incubation, not a canonical MCP save surface",async()=>{
  const routing=await read("skills/memorizer-mcp-routing/SKILL.md");
  const readme=await read("README.md");
  assert.ok(routing.includes("Concept Yard（構想置場）"));
  assert.ok(routing.includes("workspace.scopes"));
  assert.ok(routing.includes("shared-site-bbs"));
  assert.ok(routing.includes("Promotion Review"));
  assert.ok(routing.includes("非正本の作業面"));
  assert.ok(routing.includes("MCP write toolを提供するとは説明しない"));
  assert.ok(readme.includes("Concept Yard（構想置場）への誘導対応"));
  assert.ok(readme.includes("Plugin v0.1.3"));
});


test("Memorizer write documentation does not confuse local save with GitHub completion",async()=>{
  const routing=await read("skills/memorizer-mcp-routing/SKILL.md");
  const connector=await read("docs/sasanoha-muse-connector.md");
  const contract=await read("docs/tool-contracts.md");
  for(const x of [routing,connector,contract]){
    assert.ok(x.includes("memorizer.save"));
    assert.ok(x.includes("memorizer.git"));
    assert.ok(x.includes("memorizer.task_status"));
    assert.ok(x.includes("readback"));
  }
});


test("remote operations preserve checkpoint and branch maintenance boundaries",async()=>{
 const s=await read("skills/memorizer-remote-operations/SKILL.md");
 for(const term of ["memorizer.remote_read","memorizer.session_find","memorizer.session_checkpoint","memorizer.remote_save","memorizer.branch_audit","memorizer.remote_status","verifiedRemote=true","expectedRevision","削除は自動化しない"]) assert.ok(s.includes(term),term);
});


test("research intake uses references, preserves sources and verifies actual writes",async()=>{
  const s=await read("skills/memorizer-research-intake/SKILL.md");
  for(const term of ["scope=references","memorizer.remote_save","verifiedRemote=true","未保存","美術室","非正本"]) assert.ok(s.includes(term),term);
});

test("assets workflow preserves licenses and distinguishes retry from unsafe replay",async()=>{
 const assets=await read("skills/memorizer-assets-routing/SKILL.md");
 const remote=await read("skills/memorizer-remote-operations/SKILL.md");
 for(const term of ["scope=assets","catalog.json","SHA-256","workspace-ci","再配布","非正本"]) assert.ok(assets.includes(term),term);
 for(const term of ["retryableRead=true","memorizer.remote_retry_read","save/checkpoint","startedAt","receipt"]) assert.ok(remote.includes(term),term);
});
