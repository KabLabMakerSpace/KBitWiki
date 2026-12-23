---
title: Build and copy to the thumb drive
description: Produce the static KBitWiki site and copy it onto the USB thumb drive.
lastUpdated: 2026-12-20
sidebar:
  order: 3
---

Build the site on a computer with Node.js, then copy the static output onto the **thumb drive** that the Pi serves.

## Build

```bash
cd site
npm install
npm run build
```

`npm run build` writes static files to `site/dist/`, including HTML, CSS, JavaScript, and the Pagefind search index. Preview the production build with `npm run preview`.

Search is generated at build time. `npm run dev` is useful for writing, but Pagefind search is available after `npm run build`.

## Stage a clean USB folder

```bash
cd site
npm run stage
```

This copies `dist/` to `site/usb-staging/`. Copy the **contents** of that folder to the root of the thumb drive so `index.html` sits at the top level.

You can also copy `site/dist/` directly:

```bash
# Example mount points — use the path for your machine
rsync -a --delete site/dist/ /media/$USER/KBITWIKI/
# macOS
rsync -a --delete site/dist/ /Volumes/KBITWIKI/
```

## Insert the thumb drive

1. Eject the thumb drive cleanly.
2. Insert it into the Pi Zero W. The Pi mounts USB media read-only.
3. Join the KBitWiki hotspot and reload the wiki.

Supported formats: FAT16, FAT32, NTFS. exFAT is not supported.

## After content changes

Edit Markdown, run `npm run build` and `npm run stage` again, and replace the files on the thumb drive. The Pi does not need a rebuild of the operating system image for wiki updates.
