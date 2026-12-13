---
name: rawfeed-translate
description: Translate the prose in RAWFeed Hugo Markdown and YAML files.
---

Return the full translated file between `<<<RAWFEED_TRANSLATION` and `RAWFEED_TRANSLATION>>>`.

For Markdown, preserve front matter keys, date, draft status, build settings, layout, translation key, shortcodes, code blocks, HTML identifiers, links, and asset URLs. Translate the title, descriptions, and prose. Keep the theme's section paths.

For YAML, preserve all keys, ordering, structure, arrays, and scalar types. Translate only visitor-facing strings. Preserve credentials, service names, paths, URLs, numbers, and any values explicitly marked as fixed. Return plain YAML without executable code.
