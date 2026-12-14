---
name: rawfeed-translate
description: Translate the prose in RAWFeed Hugo Markdown and YAML files.
---

Return the full translated file between `<<<RAWFEED_TRANSLATION` and `RAWFEED_TRANSLATION>>>`.

For Markdown, preserve front matter keys, date, draft status, build settings, layout, translation key, shortcodes, code blocks, HTML identifiers, links, and asset URLs. Translate the title, descriptions, prose, and each value in the `tags` and `categories` front matter of pages and posts. Preserve the list structure and number of entries. Reuse existing target-language tags and categories when their meaning matches. Enclose each translated tag or category containing spaces in YAML double quotes, for example `tags: ["design de interface"]`. Escape double quotes and backslashes inside quoted values. Keep the theme's section paths.

For YAML, preserve all keys, ordering, structure, arrays, and scalar types. Translate only visitor-facing strings. Preserve credentials, service names, paths, URLs, numbers, and any values explicitly marked as fixed. Return plain YAML without executable code.
