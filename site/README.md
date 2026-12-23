# KBitWiki Starlight site

Offline documentation site for the KBitWiki Raspberry Pi Zero W hotspot.

## Commands

Run these from the `site/` directory:

| Command | Action |
| --- | --- |
| `npm install` | Install Astro, Starlight, and build tools |
| `npm run dev` | Local writing preview at `http://localhost:4321` |
| `npm run build` | Production static site in `dist/`, including Pagefind |
| `npm run preview` | Serve the production build locally |
| `npm run stage` | Copy `dist/` to `usb-staging/` for the thumb drive |
| `npm run verify` | Check recency weights and offline asset references |

See the repository [README](../README.md) for hotspot hardware notes and the USB copy workflow.

## Add a page

Create a Markdown file under `src/content/docs/` with `title` and `lastUpdated` (or `date`) frontmatter, then rebuild.
