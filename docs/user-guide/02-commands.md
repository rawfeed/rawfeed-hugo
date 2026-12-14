# Commands

Run commands from the site root. General form: `npm run rawfeed -- <command> [options]`. `npm run rawfeed` or `npm run rawfeed -- help` shows grouped help; use `npm run rawfeed -- help <command>` or `<command> --help` for details. The package shortcuts are `npm run build`, `npm run serve`, `npm run preview`, `npm test`, and `npm run hugo -- <Hugo options>`.

## Development

| Command | Behavior |
| --- | --- |
| `serve [Hugo options]` | Runs `hugo server`, defaults to port 4321, includes drafts unless explicitly overridden. |
| `build [Hugo options]` | Runs `hugo build`, then minifies HTML/JavaScript and optimizes PNG/JPEG in the selected destination (default `public/`). |
| `preview [options]` | Serves existing built output, default `public/`. |
| `hugo [Hugo options]` | Runs Hugo directly; `hugo stop` stops this project's Hugo/preview servers. |
| `test` | Runs `npm test`: production build, integration tests, and Chromium browser tests. |
| `install` | Runs `npm install`. |
| `version` | Prints package name and version. |

The wrapper maps `--outDir` to Hugo `--destination` and `--drafts` to `--buildDrafts`. Hugo executable defaults to `hugo`; set `RAWFEED_HUGO` to select another executable.

## Content

| Command | Options | Behavior |
| --- | --- | --- |
| `create:draft`, `create:page`, `create:pixel` | `--lang <code>`, `--ref <ref>`, `-y, --yes` | Create from the matching archetype. `--ref` sets a shared `translationKey`. |
| `post:draft` | `--lang <code>` | Move drafts into the blog posts area. |
| `post:list` | `--lang <code>`, `--tag <tag>`, `--date <prefix>` | List posts, optionally filtered by tag/date prefix. |
| `restore:resume`, `restore:donate`, `restore:contact`, `restore:licenses` | `--lang <code>`, `-y, --yes` | Restore sample content from `scripts/templates/`. |
| `home:about`, `home:blog` | — | Select the about page or blog index as the home page. |
| `blog:enable`, `blog:disable`, `pixels:enable`, `pixels:disable` | — | Toggle the section setting. |

`--lang` defaults to the site's default content language. `-y` skips confirmation where offered. Language files use Hugo's language suffix conventions; inspect the created file and `--help` for the command-specific behavior.

## Languages

- `lang:add <code>` adds a secondary language to Hugo configuration and prepares language-specific screen/section files.
- `lang:rm <code> [-y, --yes]` removes the language and its associated localized content after confirmation.

Codes use two or three letters and optional subtags (for example `es` or `es-mx`). The default language cannot be removed as a secondary language.

## AI translation

Commands translate blog posts, pages, pixels, and interface data. They use configured secondary languages; without `--lang`, all secondary languages are selected. Configure languages first with `lang:add` or `config/_default/hugo.yaml`.

| Command | Files translated |
| --- | --- |
| `translate` | All kinds, or kinds selected with `--only` |
| `blog:translate` | Blog posts |
| `page:translate` | Pages and section index pages |
| `pixel:translate` | Pixel entries |
| `config:translate` | Screen/interface YAML data |
| `ai status` | Installed AI agent and login status |
| `ai -a <claude|codex|opencode> -lm` | Lists available models for the selected agent |

The translation command reads `scripts/templates/SKILL.md` from the project. For interactive use, `npm run rawfeed -- translate --install-skill` copies it to `.claude/skills/rawfeed-translate/SKILL.md` and `.agents/skills/rawfeed-translate/SKILL.md` in the site directory.

Translation instructions include page and post front matter `tags` and `categories`. Translated values containing spaces use YAML double quotes.

Translation options: `-l, --lang <code>` selects one secondary language; `-a, --agent <agent>` selects Claude Code, Codex, or OpenCode; `-m, --model <model>` selects a model; `-e, --effort <low|medium|high>` sets reasoning effort (default `medium`; not used by OpenCode); `-i, --ignore <patterns>` skips comma-separated source paths; `-u, --update` redoes translations whose source changed; `-n, --dry-run` reports work without changing files; `-y, --yes` skips confirmation. `translate` also accepts `--only posts,pages,pixels,data` and `--install-skill` to install the translation skill for supported agents. Each specialized command selects its own kind. Use `--help` for exact options.

Install the chosen agent CLI and authenticate it before translation. Without an explicit agent, the CLI asks you to select one. Existing translations are tracked against their source; hand-translated files are retained unless update is requested. Content translations use language-suffixed Markdown; translated screen YAML is written to `data/locales/<code>/`.

## Maintenance

| Command | Options and behavior |
| --- | --- |
| `doctor [path]` | Checks URL/base, robots/sitemap, generated internal links, contact/CAPTCHA, analytics, and comments. `--html` checks duplicate IDs and missing image alt; `--assets` checks published source-map references; `--seo` checks canonical URLs; `--all` enables all three. |
| `headers` | Generates security header snippets; see options below. |
| `minify` | Minifies `public/`, optimizes PNG/JPEG when smaller, creates WebP/AVIF variants, and adds supported variants to generated image elements. |
| `backup` | Writes a ZIP backup under `tmp/`. `-d, --destination <dir>` selects an existing destination directory; `-a, --append <path>` includes an additional project-relative path and may be repeated. |
| `clean --cache`, `clean --all`, `clean:cache`, `clean:all` | Removes Hugo caches/lock and generated `public/`; `--all` also removes the additional generated project state described by the command. |
| `new [path] [--force]` | Creates a site copy (default `my-site`). Nonempty destinations require `--force`; replaced files are retained in a timestamped backup directory. |

`doctor` returns a failing status for errors. Build first for generated-link and output checks. It does not validate every setting or external service.

### Header options

`headers` accepts `-t, --target <target>` (`netlify`, `cloudflare`, `nginx`, `caddy`, or `all`; default all; repeatable or comma-separated), `-o, --output <dir>` (default `headers/`), `--frame-ancestors <sources>` (default `'self'`), `--coep <credentialless|require-corp>` (omitted by default), `--preload` (adds HSTS preload), and `-f, --force` (overwrite existing files). Netlify/Cloudflare receive `_headers` files; nginx/Caddy receive include snippets. COEP may prevent third-party embeds from loading.

## Update the theme

Run `npm run update` from the site root to install the latest stable GitHub release. The updater compares the release with your installed version and local files. It updates project runtime files and configuration, while excluding documentation and test files. For configuration files, it adds newly introduced keys while preserving your existing values and keys you removed. Code changes are merged when possible. A conflict in a managed project file stops the update and reports the conflict.

Preview the file changes without applying them with `npm run update -- --dry-run`. The updater keeps a backup under `tmp/rawfeed-update-backup-*`, including a `changes.json` manifest of changed paths. Run `npm run build` and `npm test` afterward to check the site.

If an older updater stops on a conflict in `docs/` or `tests/`, extract the corrected release into a separate directory, install its dependencies there, and run its updater against the existing site. Pass `--base` only when the installed-version archive is unavailable, using a pristine copy of that version:

```sh
cd /path/to/latest-release
npm ci
node scripts/commands/update.mjs --project /path/to/site --base /path/to/clean-installed-version
```

The `--base` directory must be a pristine copy of the site's installed version. Git must be installed for merging concurrent code edits. The site and release directories must have their matching project name and version in `package.json`.
