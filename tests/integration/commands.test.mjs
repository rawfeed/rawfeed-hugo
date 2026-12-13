import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import test from "node:test";

const cli = (args, cwd = ".", input = "") => {
  const run = spawnSync(process.execPath, ["scripts/rawfeed.mjs", ...args], {cwd, input, encoding:"utf8"});
  assert.equal(run.status, 0, run.stdout + run.stderr);
  return run.stdout;
};

test("copies a site and manages language and content in the copy", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rawfeed-hugo-"));
  t.after(() => fs.rmSync(tmp, {recursive:true,force:true}));
  const site = path.join(tmp, "site");
  cli(["new", site]);
  fs.symlinkSync(path.resolve("node_modules"), path.join(site, "node_modules"), "dir");
  cli(["lang:add", "es"], site);
  assert.ok(fs.existsSync(path.join(site, "content/_index.es.md")));
  cli(["create:draft","--lang","es","--yes"], site, "Un ejemplo\n");
  assert.match(fs.readFileSync(path.join(site,"content/blog/un-ejemplo.es.md"),"utf8"), /draft: true/);
  cli(["post:draft","--lang","es"], site, "1\n");
  assert.match(fs.readFileSync(path.join(site,"content/blog/un-ejemplo.es.md"),"utf8"), /draft: false/);
  assert.match(cli(["blog:translate", "--lang", "es", "--dry-run"], site), /Dry run/);
  cli(["blog:disable"], site);
  const build = spawnSync(process.env.RAWFEED_HUGO || "hugo", ["build"], {cwd:site,encoding:"utf8"});
  assert.equal(build.status,0,build.stdout+build.stderr);
  assert.ok(!fs.existsSync(path.join(site,"public/blog/index.html")));
  cli(["lang:rm", "es", "--yes"], site);
  assert.ok(!fs.existsSync(path.join(site, "content/_index.es.md")));
});
