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
