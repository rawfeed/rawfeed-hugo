# Developing RAWFeed Hugo

## Install the tools

- Install **Hugo Extended 0.172.0 or newer** for your operating system. [Official Hugo installation guide](https://gohugo.io/installation/)
- Install **Node.js 22.23.4 or newer** with npm. [Node.js downloads](https://nodejs.org/en/download)
- Install **standalone Dart Sass 1.109.0** and make its `sass` executable available on your PATH. [Dart Sass installation](https://sass-lang.com/install/)

Run these commands from the repository root to check the versions your terminal sees and install the dependencies from the lockfile.

```sh
hugo version
sass --version
node --version
npm ci
```

If you keep a separate Hugo installation, start RAWFeed with its executable path.

```sh
RAWFEED_HUGO=/path/to/hugo npm run serve
```

## Configure the site

| Path | What to edit |
| --- | --- |
| `config/_default/hugo.yaml` | Site title, public `baseURL`, languages, taxonomies, and permalinks |
| `config/_default/params.yaml` | Appearance, sections, pagination, feeds, and integrations |
| `content/` | Markdown content and front matter. Posts live in `content/blog/` and photos in `content/pixels/` |
| `data/screen/` and `data/locales/<code>/` | Default and translated interface labels |
| `themes/rawfeed/layouts/` | Hugo templates, partials, shortcodes, and render hooks |
| `themes/rawfeed/assets/` and `themes/rawfeed/static/` | Sass and browser scripts processed by Hugo, plus static theme files |

Set `baseURL` to the deployed URL, including any subpath, before building for production. For a site-specific template override, create the corresponding file under the project's top-level `layouts/` directory. For changes intended for every site using the theme, edit its layout under `themes/rawfeed/layouts/`. [Configuration reference](docs/user-guide/04-configuration.md)

## Run and verify changes

| Command | What it does |
| --- | --- |
| `npm run serve` | Starts Hugo at `http://localhost:4321` with drafts enabled |
| `npm run serve -- --port 8080` | Runs the development server on another port |
| `npm run build` | Builds and optimizes the production site in `public/` |
| `npm run preview` | Serves the production files from the latest build |
| `npm run rawfeed -- doctor` | Checks configuration and available build output |
| `npm test` | Builds the site and runs the Node test suite |

Install Chromium with `npx playwright-core install chromium` before running the browser checks locally. When editing a shared layout, check both the default site and a localized route such as `/pt-br/`. When changing links or asset URLs, also preview a build configured with a deployment subpath. [Testing guide](docs/developer-guide/02-testing.md)

CLI commands are registered in `scripts/rawfeed.mjs`, with implementation under `scripts/lib/` and `scripts/commands/`. [CLI and rendering internals](docs/developer-guide/01-development.md)
