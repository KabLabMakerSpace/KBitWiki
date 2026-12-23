---
title: Offline search and recency
description: How Pagefind indexing and lastUpdated recency weights work on KBitWiki.
lastUpdated: 2026-12-23
sidebar:
  order: 1
---

KBitWiki search uses Pagefind, which Starlight runs at the end of `npm run build`. The index is written into `dist/pagefind/` and queried in the browser. No search server is required on the Pi.

## Recency weighting

Each page body is wrapped with a Pagefind weight derived from its date:

```html
<div class="sl-markdown-content" data-pagefind-weight="1.87">
```

The date comes from `lastUpdated`, then `date`, then Git history. The weight is computed at build time:

- Updated today: `2.0`
- Linear decline over 730 days
- Two years or older, or undated: `1.0`

Pagefind applies weights on a quadratic scale, so `2.0` has more influence than `1.0`, while keyword relevance still decides whether a page matches at all. A precise title match on an older hardware note can still outrank a newer page that barely mentions the term.

The wrapper also records `data-pagefind-sort="date:YYYY-MM-DD"` and `data-pagefind-meta="updated:YYYY-MM-DD"` for inspection.

## Try it

Search for **thumb drive**. The current deploy guide and the older USB hardware note both use that phrase. The newer guide should rank higher when the keyword match is similar.

Search also works with the hotspot offline, because the Pagefind JavaScript and index are copied onto the thumb drive with the rest of the site.

## Rebuild after date changes

Weights are baked into the HTML during the build. After you change `lastUpdated` or `date`, run `npm run build` again before copying files to the thumb drive.
