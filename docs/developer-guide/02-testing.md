# Testing and documentation

`npm test` runs `npm run build` followed by Node's test runner. The suite includes integration tests for build output and CLI commands, plus browser tests in `tests/browser/` that use Playwright with Chromium. CI runs on Ubuntu with Node 24, installs Hugo Extended 0.172.2 and standalone Dart Sass 1.109.0, installs npm dependencies and Chromium with system dependencies, then runs `npm test`.

Local requirements are Hugo Extended 0.172.2 or newer, Dart Sass 1.109.0 available as `sass` on `PATH`, Node.js 22.23.4 or newer, npm dependencies, and Playwright Chromium for browser checks. Dart Sass is a standalone executable, not an npm package. `npm test` builds the site, so it writes generated output.

Useful manual checks after template/configuration changes include a regular page, blog post, tag page, pixel page, localized route, search, comments, contact form, résumé, and external embeds as applicable. Check production output when testing canonical URLs and analytics; analytics scripts are emitted only for Hugo production builds.

## Documentation

English documentation lives under `docs/`. Keep command names and defaults synchronized with `scripts/rawfeed.mjs`, `package.json`, `config/_default/`, `data/screen/`, and theme templates. Document incomplete features and configuration prerequisites where users encounter them. Astro guides can be used as a migration coverage checklist, but describe only behavior implemented in Hugo.
