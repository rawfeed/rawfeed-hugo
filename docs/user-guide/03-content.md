# Content and Hugo hierarchy

Hugo reads Markdown from `content/`. Front matter and content archetypes define page metadata and default values. See `themes/rawfeed/archetypes/` for the theme archetypes.

| Content | Location |
| --- | --- |
| Home page | `content/_index.md` |
| Regular pages | `content/<name>.md` |
| Blog section index | `content/blog/_index.md` |
| Blog posts | `content/blog/<slug>.md` |
| Blog drafts | `content/blog/` with `draft: true` or a future publish date |
| Pixels section index and entries | `content/pixels/` |
| Publications | `content/pub/` |
| Interface strings | `data/screen/*.yaml` |
| Theme layouts and shortcodes | `themes/rawfeed/layouts/` |
| Project configuration | `config/_default/` |

Hugo language configuration lives in `config/_default/hugo.yaml`. The default language is `en-us`. English content is at the root. The `pt-br` translation uses language-suffixed files such as `content/_index.pt-br.md` and matching section files. Hugo generates language-prefixed URLs. Translation references can be connected through matching `translationKey` front matter when relevant. The CLI's `--ref` option writes the repository's configured reference field, so inspect the resulting front matter and templates when connecting language variants.

## Front matter and drafts

Use YAML front matter between `---` lines. Blog posts generally define `title`, `date`, `description`, `tags`, and `rawfeed_layout: blog/post`. The blog archive and search index are built from pages with the `blog/post` layout. A draft is excluded from production unless Hugo is asked to build drafts. `npm run serve` includes drafts by default.

Set `published: false` only when the relevant template or build logic uses that field. Hugo's standard draft control is the `draft` front matter value. Use the archetype and sample content as the reliable schema for each content type.

The centered heading and introductory description on the donate page are Markdown content in `content/donate.md`. The donation methods and their labels remain in `data/screen/donate.yaml`.

## Shortcodes

The theme provides Hugo shortcodes under `themes/rawfeed/layouts/_shortcodes/`. Here is an example.

```text
{{< video title="Talk" url="https://youtu.be/AaCMvEXM-HQ" >}}
{{< image src="/assets/images/example.jpg" title="Example" caption="Caption" width="640" >}}
{{< alert type="warning" content="Check this setting." >}}
{{< chart label="Visitors" labels="Jan,Feb" data="3,5" >}}
{{< tabs >}}...{{< /tabs >}}
{{< details summary="More information" >}}...{{< /details >}}
```

The video shortcode supports YouTube, Vimeo, Dailymotion, configured HTTPS frame sources, and common video file extensions. YouTube uses the privacy-enhanced host. A video host must be allowed by `services.csp.frame-src`. Video files require suitable `media-src` policy. The image shortcode accepts alignment, dimensions, lazy-loading options, caption, and border styling. The chart shortcode loads the locally bundled Chart.js runtime. Tabs, details, alerts, image, social links, and video shortcodes are implemented.

Goldmark allows unsafe HTML and block/title attributes are enabled in `config/_default/hugo.yaml`. This permits raw HTML in Markdown. Use care when accepting untrusted content.

## Astro migration mapping

Astro and Hugo use different content and template systems. The Astro directories do not work as Hugo input without conversion.

| Astro source | Hugo destination or equivalent |
| --- | --- |
| `index.md` | `content/_index.md` |
| `_posts/YYYY-MM-DD-slug.md` | `content/blog/slug.md`, retain the date in front matter |
| `_drafts/` | `content/blog/` with Hugo `draft: true` |
| `_pages/` | `content/<name>.md` |
| `_pixels/` | `content/pixels/` |
| `_config/state.json` | `config/_default/params.yaml` and Hugo section/front matter settings |
| `_config/generic/site.ts` | `config/_default/hugo.yaml`, `config/_default/params.yaml` |
| `_config/generic/theme.ts` | `config/_default/params.yaml` plus theme Sass |
| `_config/generic/i18n.ts` | `config/_default/hugo.yaml` language configuration |
| `_config/integrations.ts` | `config/_default/params.yaml` `services` values and CSP configuration |
| `_config/screen/*.ts` | `data/screen/*.yaml` |
| `_config/screen/<code>/` | language-specific screen data under `data/screen/` as supported by Hugo data lookup |
| `src/styles/` | `themes/rawfeed/assets/styles/` or site `assets/` overrides |
| `src/scripts/` | `themes/rawfeed/assets/scripts/` or site asset overrides |
| `src/includes/` and Astro components | Hugo layouts, partials, shortcodes, and render hooks under `themes/rawfeed/layouts/` |
| `dist/` | Hugo output `public/` by default |

Move values by hand and review each Hugo build. Astro components, integrations, and content helpers do not have automatic converters. The same principle applies to older Jekyll layouts and Liquid includes. Convert Astro include usage into Hugo shortcodes or partials.

The `pub` link in the site navigation opens the public files index in a new browser tab. It is shown when the project has public files configured.
