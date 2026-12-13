# Installation

## Requirements

- Hugo Extended 0.172.0 or newer
- Node.js 22.23.4 or newer and npm
- Standalone Dart Sass 1.109.0 available as `sass` on `PATH` (not an npm dependency)
- `zip` for the backup command
- Playwright Chromium for local browser tests

CI uses Node 24, Hugo Extended 0.172.2, standalone Dart Sass 1.109.0, and installs Chromium plus its system dependencies. Set `RAWFEED_HUGO` to use a different Hugo executable.

## Install Hugo

Choose your operating system in the official guide and follow the steps for Hugo Extended. [Official Hugo installation guide](https://gohugo.io/installation/)

In the terminal where you will run RAWFeed, use `hugo version` to confirm that the version on your `PATH` is 0.172.0 or newer. If you installed Hugo in a separate location, set `RAWFEED_HUGO` to the path to that executable.

## Run the checked-in site

```sh
npm ci
npm run serve
```

The development server listens on port 4321 and includes drafts. Forward Hugo options to change the port:

```sh
npm run serve -- --port 8080
```

## Create a site copy

```sh
npm run rawfeed -- new ../my-site
cd ../my-site
npm install
npm run serve
```

The default destination is `my-site`. A nonempty destination requires `--force`. Existing files that would be replaced are moved to a timestamped `rawfeed-backup-*` folder. Generated output, dependencies, Git metadata, Hugo resources, `tmp/`, and `headers/` are excluded from copies.

## Build and preview

```sh
npm run build
npm run preview
```

Hugo writes to `public/` by default. Build then minifies HTML and JavaScript, optimizes PNG/JPEG when smaller, creates WebP and AVIF variants, and adds supported variants to generated image elements. Preview serves existing output. Pass Hugo's `--destination` to build and the same destination to preview when using another output directory.
