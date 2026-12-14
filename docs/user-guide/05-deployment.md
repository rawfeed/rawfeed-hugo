# Deployment and hosting

Build the static site and publish Hugo's output directory. The default is `public/`.

```sh
npm ci
npm run rawfeed -- doctor
npm run build
```

Set the production `baseURL` in `config/_default/hugo.yaml` before building. `doctor` checks the configured URL and base, `robots.txt`, sitemap availability, broken local links in the generated site, contact form integration values, analytics, and comments. Run it after the build to check generated links. Optional checks are `--html`, `--assets`, `--seo`, or `--all`.

The build produces a static site with no runtime Node service. Configure the host to serve `public/` at the intended URL. GitHub Pages, Netlify, Cloudflare Pages, nginx, Caddy, and other static hosting setups can serve the output. Set the correct Hugo command and Node dependencies in the host build environment. Install a Hugo version at or above 0.172.0.

## Feeds and indexing

`robots.txt` is enabled. Hugo generates the sitemap. RSS is disabled in `hugo.yaml`. The theme emits an Atom feed at `params.feeds.path`, default `/feed.xml`. Optional JSON, tag, language, and full-content variants are controlled by `feeds.json`, `feeds.tags`, `feeds.languages`, and `feeds.full_content` in `config/_default/params.yaml`.

## Response headers

Run `npm run rawfeed -- headers` to generate snippets under `headers/`. Netlify and Cloudflare use `_headers`, which must be copied to the root of the published directory. nginx and Caddy outputs must be included in the server or site configuration. Configure host-level headers before relying on them. Check the result with `curl -I https://example.com/`.

The generator sets HSTS, COOP, CSP `frame-ancestors`, content type, referrer, and permissions headers. COEP is absent by default because it can block embeds. Test third party video and comment integrations after changing security headers. The generated CSP sets `frame-ancestors`. The production build also emits a CSP meta tag from the theme’s host lists. Configure a full CSP response policy on the host when required.

## Incomplete deployment checks

The `doctor` command checks common configuration and output failures, but it does not validate every host's settings, network integrations, or all external links. Verify the deployed pages, canonical URLs, feeds, forms, embeds, and browser console on the target host. No CI deployment workflow is documented as part of the implemented Hugo tooling.

## Static files

Place files and folders that should be copied unchanged into the site's root in `static/`. Hugo copies them into the generated `public/` output, preserving subdirectories. For example, `static/CNAME` becomes `public/CNAME`. The generated `public/` directory is build output; keep source files in `static/`.
