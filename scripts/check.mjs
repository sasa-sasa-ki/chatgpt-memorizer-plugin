import { readFile, readdir } from "node:fs/promises";
import assert from "node:assert/strict";

const readJson = async path => JSON.parse(await readFile(path,"utf8"));
const manifest=await readJson("plugin.json");
const mirror=await readJson(".codex-plugin/plugin.json");
const binding=await readJson(".app.json");
const pkg=await readJson("package.json");
assert.deepEqual(manifest,mirror,"root/Codex manifests diverged");
assert.equal(manifest.name,pkg.name);
assert.equal(manifest.version,pkg.version);
assert.equal(manifest.extensions["com.openai"].apps,"./.app.json");
assert.ok(manifest.extensions["com.openai"].interface.shortDescription.length<=30);
assert.deepEqual(Object.keys(binding.apps),["memorizer"]);
assert.match(binding.apps.memorizer.id,/^asdk_app_[A-Za-z0-9_]+$/);
assert.equal(binding.apps.memorizer.required,true);
assert.equal(JSON.stringify(binding).includes("https://"),false,"no endpoint URL in .app.json");
const allowed=new Set([
"memorizer-bootstrap","memorizer-canon-integrity","memorizer-canon-migration",
"memorizer-canon-operations","memorizer-references-routing",
"memorizer-session-checkpoints","memorizer-toolbox-routing",
"memorizer-workspace-access-routing","memorizer-mcp-routing","memorizer-remote-operations","memorizer-research-intake","memorizer-assets-routing"
]);
const dirs=(await readdir("skills",{withFileTypes:true})).filter(x=>x.isDirectory()).map(x=>x.name);
for(const slug of allowed){
  assert.ok(dirs.includes(slug),`missing skill ${slug}`);
  const content=await readFile(`skills/${slug}/SKILL.md`,"utf8");
  assert.ok(/^---\r?\n/u.test(content),`missing YAML frontmatter ${slug}`);
  assert.ok(content.includes(`name: ${slug}`),`name mismatch ${slug}`);
  assert.ok(content.includes("description:"),`description missing ${slug}`);
}
assert.deepEqual([...dirs].sort(),[...allowed].sort());
console.log(`Plugin validation OK: ${allowed.size} skills; identity ${manifest.name} ${manifest.version}`);
