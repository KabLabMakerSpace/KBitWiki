#!/usr/bin/env node
/**
 * Copy the production build into usb-staging/ so the folder can be copied
 * onto a KBitWiki FAT32/NTFS thumb drive.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(siteRoot, 'dist');
const stagingDir = join(siteRoot, 'usb-staging');

if (!existsSync(distDir)) {
	console.error('No dist/ folder found. Run npm run build first.');
	process.exit(1);
}

rmSync(stagingDir, { recursive: true, force: true });
mkdirSync(stagingDir, { recursive: true });
cpSync(distDir, stagingDir, { recursive: true });

console.log(`Staged static site at ${stagingDir}`);
console.log('Copy the contents of usb-staging/ to the root of the KBitWiki thumb drive.');
