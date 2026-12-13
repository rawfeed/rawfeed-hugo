import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {chromium} from "playwright-core";

test("desktop and mobile theme, search, and interactive Markdown", async (t) => {
  const executablePath = process.env.CHROME_PATH || chromium.executablePath();
  if (!fs.existsSync(executablePath) && !process.env.CI) return t.skip("Install Chromium or set CHROME_PATH");
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  const origin = "http://rawfeed.test";
  const page = await browser.newPage();
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = path.join("public", url.pathname, url.pathname.endsWith("/") ? "index.html" : "");
    return fs.existsSync(file) ? route.fulfill({path:file}) : route.fulfill({status:404});
  });
  for (const width of [320, 1280]) {
    await page.setViewportSize({width,height:800});
    await page.goto(origin + "/blog/?search=open");
    await page.locator("#blog-search__input").fill("astro");
    await page.locator("#blog-search__results li").first().waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),width);
    const theme = await page.locator("html").getAttribute("data-theme");
    await page.locator("#toggle-theme").click();
    assert.notEqual(await page.locator("html").getAttribute("data-theme"), theme);
    await page.goto(origin + "/any-page/");
    await page.locator(".tab-btn").first().waitFor();
  }
});

test("blog history restores metadata and tabs support arrow keys", async (t) => {
  const executablePath = process.env.CHROME_PATH || chromium.executablePath();
  if (!fs.existsSync(executablePath) && !process.env.CI) return t.skip("Install Chromium or set CHROME_PATH");
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  const origin = "http://rawfeed.test";
  const page = await browser.newPage();
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = path.join("public", url.pathname, url.pathname.endsWith("/") ? "index.html" : "");
    return fs.existsSync(file) ? route.fulfill({path:file}) : route.fulfill({status:404});
  });
  await page.goto(origin + "/blog/tags/");
  const tagsTitle = await page.title();
  await page.goto(origin + "/blog/");
  await page.locator('.subnav a[href$="/tags/"]').click();
  await page.locator('#weblog-content[data-view="blog/tags"]').waitFor();
  assert.equal(await page.title(), tagsTitle);
  await page.goBack();
  await page.locator('#weblog-content[data-view="blog/index"]').waitFor();
  await page.goto(origin + "/contact/");
  const group = page.getByRole("tablist").first();
  const first = group.getByRole("tab").first();
  const last = group.getByRole("tab").last();
  await first.focus();
  await page.keyboard.press("ArrowLeft");
  assert.equal(await last.getAttribute("aria-selected"), "true");
  await page.goto(origin + "/resume/");
  await page.emulateMedia({media:"print"});
  assert.match(await page.locator("#print-this").innerText(), /John A\. Doe/);
});
