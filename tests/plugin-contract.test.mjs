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

test("shared Sasanoha memory is routed without granting direct writes",async()=>{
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
  assert.ok(routing.includes("GitHubへの書き込み許可は追加しない"));
});
