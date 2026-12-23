---
title: Add Markdown pages
description: Create or update KBitWiki articles and set dates used by search recency.
lastUpdated: 2026-12-21
sidebar:
  order: 2
---

Wiki pages are Markdown or MDX files in `site/src/content/docs/`. The file path becomes the URL.

## Create a page

1. Add a file such as `site/src/content/docs/guides/radio-check.md`.
2. Start the file with frontmatter that includes `title`, `description`, and `lastUpdated`, then add the page body. For example: `title: Radio check` and `lastUpdated: 2026-12-21`.
3. Put the page in `guides/`, `hardware/`, `reference/`, or `notes/` so it appears in the matching sidebar group.
4. From `site/`, run `npm run dev` to preview, then `npm run build` for the USB copy.

## Dates for search ranking

Set one of these fields so Pagefind can prefer newer pages:

| Frontmatter | Used for |
| --- | --- |
| `lastUpdated` | Preferred. Also shown in the page footer. |
| `date` | Fallback content date when `lastUpdated` is omitted. |

If neither field is set, Starlight can fall back to the file’s Git history when `lastUpdated: true` is enabled in `astro.config.mjs`. Pages with no date keep the baseline search weight of `1.0`.

Use ISO dates (`YYYY-MM-DD`). Newer dates produce a higher `data-pagefind-weight` in the built HTML.

## Images and files

- Place article images in `site/src/assets/` and reference them with a relative path.
- Place favicons and other static files in `site/public/`.
- Keep every asset inside this project. The hotspot cannot fetch fonts, scripts, or images from the internet.
