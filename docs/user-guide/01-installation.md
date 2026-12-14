# Installation

## Requirements

- `curl`, `tar`, and Hugo Extended 0.172.0 or newer
- Node.js 22.23.4 or newer and npm
- Standalone Dart Sass 1.109.0 available as `sass` on `PATH` (not an npm dependency)
- `zip` for the backup command
- Playwright Chromium for local browser tests

CI uses Node 24, Hugo Extended 0.172.2, standalone Dart Sass 1.109.0, and installs Chromium plus its system dependencies. Set `RAWFEED_HUGO` to use a different Hugo executable.

## Install Hugo

Choose your operating system in the official guide and follow the steps for Hugo Extended. [Official Hugo installation guide](https://gohugo.io/installation/)

In the terminal where you will run RAWFeed, use `hugo version` to confirm that the version on your `PATH` is 0.172.0 or newer. If you installed Hugo in a separate location, set `RAWFEED_HUGO` to the path to that executable.

Install standalone Dart Sass 1.109.0 or newer and make sure `sass` is available on `PATH`.

## Install a site

Run the installer from the directory where you want the site created:

```sh
sh -c "$(curl -fsSL https://rawfeed.github.io/install/rawfeed-hugo.sh)"
```

The installer creates the `rawfeed-hugo` directory by default and installs npm dependencies. When it finishes, enter the project directory and start the development server:

```sh
cd rawfeed-hugo
npm run serve
```

The development server listens on port 4321 and includes drafts. To work on RAWFeed Hugo itself, clone the [development repository](https://github.com/rawfeed/rawfeed-hugo) and follow [Developer setup](../developer-guide/01-development.md). To change the server port, pass Hugo's `--port` option to `npm run serve`.

The installer downloads a GitHub tag archive with `curl` and extracts it with `tar`. By default, it uses `jq` to select the highest numeric stable `x.y.z` tag. To pin a version and skip that lookup, pass `-v 1.0.1` or `-v v1.0.1`. The installer downloads the canonical `v1.0.1` tag. For example:

```sh
sh -c "$(curl -fsSL https://rawfeed.github.io/install/rawfeed-hugo.sh)" -- -v 1.0.1
```

## Build and preview

```sh
npm run build
npm run preview
```

Hugo writes to `public/` by default. Build then minifies HTML and JavaScript, optimizes PNG/JPEG when smaller, creates WebP and AVIF variants, and adds supported variants to generated image elements. Preview serves existing output. Pass Hugo's `--destination` to build and the same destination to preview when using another output directory.
