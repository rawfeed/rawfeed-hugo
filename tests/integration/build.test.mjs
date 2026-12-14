import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {load} from "cheerio";

const read = (name) => fs.readFileSync("public/" + name, "utf8");

test("publishes the reference routes and hides the sample draft", () => {
  for (const route of ["", "blog/", "blog/archive/", "blog/categories/", "blog/categories/codeblocks/",
    "blog/tags/", "blog/tags/astro/", "blog/welcome-to-astro/", "pixels/", "pixels/first-my-pixel/",
    "any-page/", "contact/", "donate/", "licenses/", "resume/", "pub/", "pt-br/", "pt-br/blog/", "pt-br/pixels/"]) {
    assert.match(read(route + "index.html"), /<html/);
  }
  assert.ok(!fs.existsSync("public/blog/example-draft-post/index.html"));
  assert.match(read("404.html"), /404/);
  assert.match(read("feed.xml"), /<feed xmlns="http:\/\/www.w3.org\/2005\/Atom"/);
  assert.match(read("sitemap.xml"), /sitemapindex|urlset/);
  assert.match(read("robots.txt"), /Disallow: \/404.html/);
});

test("renders Markdown features and builds a search index by language", () => {
  const $ = load(read("any-page/index.html"));
  for (const selector of ["figure", ".details-start", ".tabs-start", ".chart-box canvas", "iframe", "pre code"])
    assert.ok($(selector).length, selector);
  const index = JSON.parse(read("assets/json/blog_search.json"));
  assert.equal(index.length, 4);
  assert.ok(index.some((entry) => entry.url.endsWith("/blog/welcome-to-astro/")));
  assert.deepEqual(JSON.parse(read("assets/json/pt-br/blog_search.json")), []);
  assert.ok(fs.existsSync("public/assets/images/avatars/dark.avif"));
  assert.match(read("assets/css/style.css"), /@layer theme/);
});

test("renders the archive, categories, avatar, and page dates with shared theme markup", () => {
  const blog = load(read("blog/index.html"));
  assert.equal(blog('.subnav a[href="/blog/archive/"]').length, 1);
  assert.equal(blog("#avatar-hexagon-clip").length, 1);
  assert.ok(blog(".avatar-front .avatar-hexagon").length);
  const categories = load(read("blog/categories/index.html"));
  assert.equal(categories(".archive__title").text().trim(), "[ categories ]");
  assert.equal(categories('.term-index a[href="/blog/categories/codeblocks/"]').length, 1);
  const page = load(read("any-page/index.html"));
  assert.equal(page(".page-meta .dt-published").attr("datetime"), "2025-10-13T13:24:43Z");
  assert.equal(page(".page-modified .dt-modified").attr("datetime"), "2025-10-14T11:17:11Z");
  assert.ok(page(".markdown-content .tabs-start").length);
  assert.equal(page('script[src$="/search.js"]').length, 0);
});
