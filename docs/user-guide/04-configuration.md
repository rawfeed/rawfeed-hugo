# Configuration and Astro migration

Site settings are split between Hugo's site configuration, theme parameters, and YAML interface data.

| File | Purpose |
| --- | --- |
| `config/_default/hugo.yaml` | Base URL, title, theme, language list, timezone, taxonomies, permalinks, pagination, markup, and theme mode |
| `config/_default/params.yaml` | Theme defaults, SEO image, feeds, CSP and service integrations, section switches, and theme parameter bridge |
| `data/screen/*.yaml` | Interface text and per-section presentation settings |
| `themes/rawfeed/hugo.yaml` | Theme defaults and parameter schema values |
| `themes/rawfeed/theme.toml` | Theme identity and minimum Hugo version |

Hugo merges project configuration with theme defaults. Project values override theme defaults. Keep local settings in `config/` and `data/` rather than editing the theme when possible.

## URL and language settings

`baseURL` in `config/_default/hugo.yaml` defaults to `/`. Set it to the full canonical origin for deployment, such as `https://example.com/`. `relativeURLs` behavior is not customized by this project. For a site mounted below a domain path, include the path in `baseURL`, for example `https://example.com/demo/`. When overriding the URL on the command line, pass the same `--baseURL` to build and preview.

`defaultContentLanguage` defaults to `en-us`. `languages.en-us` and `languages.pt-br` define locale, label, and weight. Add language entries here and add corresponding content and interface data. The `lang:add` CLI command prepares files and the config language entry. Interface text is in `data/screen/` and the theme resolves a language-specific screen when available, with default data as fallback.

## Theme and content options

The following values in `config/_default/params.yaml` control theme defaults.

| Setting | Default | Effect |
| --- | --- | --- |
| `default.separator` | `⨟` | Theme display separator |
| `default.width` | `920` | Main layout width |
| `default.background_focus` | `false` | Background focus styling switch |
| `default.rounding` | `false` | Rounded style switch |
| `default.user_select` | `text` | Text selection behavior |
| `default.font.style` | IBM Plex Mono, DejaVu Sans Mono, Consolas, monospace | Font stack |
| `default.font.size` | `16px` | Base font size |
| `default.font.spacing` | `normal` | Letter spacing setting |
| `feeds.path` | `/feed.xml` | Atom feed path |
| `feeds.json` | `false` | Extra JSON feed generation |
| `feeds.tags` | `false` | Per-tag feeds when enabled |
| `feeds.languages` | `false` | Per-language feeds when enabled |
| `feeds.full_content` | `false` | Include full content in optional JSON feeds and feed generation |
| `feeds.limit` | `20` | Feed item limit |
| `blog_enabled` | `true` | Blog section switch used by theme templates |
| `pixels_enabled` | `true` | Pixels section switch used by theme templates |
| `pagination_enabled` | `true` | Pagination switch |
| `posts_per_page`, `post_sort_field`, `post_sort_reverse`, `post_pagination_limit` | `50`, `date`, `true`, `0` | Blog pagination and order. A limit of zero leaves the page count unrestricted. |
| `heading_anchors` | `false` | Heading anchor switch |
| `github_alerts` | `false` | GitHub-style alert rendering switch |

The theme's default light accent is `#9D272A` and dark accent is `#F2A99D`. Theme mode defaults to `auto`. Per-language translations for visible labels belong in `data/screen/`.

## Screen data and localization

Set `navbar.avatar.shape` in `data/screen/navbar.yaml` to `hexagon` (the sample default) or `square` (the fallback for existing configurations). An empty `navbar.avatar.mark` displays the front images. The open and flip switches apply to either shape.

`data/screen/navbar.yaml`, `home.yaml`, `blog.yaml`, `contact.yaml`, `footer.yaml`, `donate.yaml`, `maintenance.yaml`, `page.yaml`, `pixels.yaml`, `pub.yaml`, `resume.yaml`, and `socials.yaml` hold literal YAML data. The checked-in screen text is primarily English. A translated language can provide its own matching YAML data. Translate the values and preserve keys and types because templates access those keys directly.

The checked-in `pt-br` content includes translated home, blog, and pixels section indexes. Several regular pages and screen data files still use English. Missing localized text may fall back to default screen data. Portuguese localization is partial.

## Optional integrations

All integrations are disabled or empty by default. Configure only the integrations used by the site.

- `services.google.site_verification` sets the search verification value.
- `services.google.analytics.enable` defaults to `false`. Set `id` when enabling analytics.
- `services.google.apps_script.url` supplies the contact form endpoint.
- `services.google.recaptcha.pubkey` is available for the configured CAPTCHA integration.
- `services.plausible`, `services.umami`, and `services.goatcounter` default to disabled and accept provider-specific identifiers and hosts.
- `services.captcha.provider` defaults to empty. `fraud_defense.site_key` and `turnstile.site_key` default to empty. Contact submission requires a compatible provider setup and Apps Script URL.
- `data/screen/blog.yaml` sets `blog.post.comments.provider` to `giscus` or `disqus`. Giscus needs repository and category identifiers. Disqus needs a shortname.

CSP source lists are under `services.csp`. The theme's defaults allow the hosts used by its embeds and selected integrations. Add any custom provider hosts to the relevant `frame-src`, `connect-src`, `img-src`, `script-src`, `style-src`, `font-src`, or `media-src` list. Run `npm run rawfeed -- doctor` to find several common missing settings.

## Astro migration map

The Astro documentation uses TypeScript files under `_config/` and content directories such as `_posts/`. Hugo uses YAML, `content/`, `data/`, and Hugo layouts. Convert values manually.

| Astro | Hugo |
| --- | --- |
| `siteConfig.url`, `siteConfig.base` | `baseURL` in `config/_default/hugo.yaml` |
| `siteConfig.title`, `siteConfig.author` | `title` and `author` in Hugo configuration or theme params |
| `siteConfig.feeds` | `feeds` in `config/_default/params.yaml` |
| `siteConfig.permalinks`, `tags`, `pagination` | `permalinks`, `taxonomies`, and `pagination` in `hugo.yaml` |
| `language.default` and Astro `i18n` | `defaultContentLanguage` and `languages` in `hugo.yaml` |
| `theme.default`, `colors`, `default`, Sass | `theme`, `colors`, `default` in theme params and theme Sass assets |
| Markdown alert and anchor settings | `github_alerts` and `heading_anchors` in theme params |
| `services` in `_config/integrations.ts` | `services` in `params.yaml` |
| `_config/state.json` section flags | `blog_enabled`, `pixels_enabled`, `pagination_enabled` in theme params |
| `_config/screen/*.ts` | `data/screen/*.yaml` |
| Astro layouts and components | Hugo layouts, partials, shortcodes, and render hooks |
| `dist/` | `public/` |

Astro integrations and components are not executed by Hugo. Recreate required behavior using Hugo templates and shortcodes. There is no automatic Astro-to-Hugo migration command.

## Resume item classes

In `data/screen/resume.yaml`, each object in `sidebar.contact.items` and `sidebar.skills.section` accepts an optional `classes` string. The theme adds its space-separated CSS classes to that contact row or skills group. For example, set `classes: 'mb-4'` to add bottom margin. Leave it empty or omit it to use the default styling.

## Resume email links and donation button text

In `data/screen/resume.yaml`, a bare email address in `sidebar.contact.items[].link` is converted to a `mailto:` link. Regular URLs continue to open as external links. In `data/screen/donate.yaml`, set `donate.open_button.text` to customize the label for donation service links. It defaults to `Open` when omitted. The copy button label remains controlled by `donate.copy_button.text`.
