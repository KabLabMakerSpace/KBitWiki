#!/usr/bin/env node
/**
 * Confirm the production build is offline-ready and that Pagefind recency
 * weights prefer newer lastUpdated / date frontmatter.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const siteRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(siteRoot, 'dist');

const EXTERNAL_RESOURCE =
	/\b(?:src|href)=["'](https?:)?\/\/[^"']+["']|url\(\s*["']?(https?:)?\/\/[^)]+\)|@import\s+["'](https?:)?\/\//i;

const ALLOWED_ABSOLUTE_URLS = [
	/^https?:\/\/kbitwiki\.local\b/i,
	/^https?:\/\/192\.168\.50\.10\b/i,
	/^https?:\/\/www\.w3\.org\//i,
];

function walk(dir, files = []) {
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) walk(path, files);
		else files.push(path);
	}
	return files;
}

function fail(message) {
	console.error(`verify failed: ${message}`);
	process.exitCode = 1;
}

if (!existsSync(distDir)) {
	console.error('No dist/ folder found. Run npm run build first.');
	process.exit(1);
}

const files = walk(distDir);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const pagefindDir = join(distDir, 'pagefind');

if (!existsSync(pagefindDir)) {
	fail('Pagefind index directory dist/pagefind is missing.');
}

const weightedPages = [];

for (const file of htmlFiles) {
	const html = readFileSync(file, 'utf8');
	const rel = relative(distDir, file);

	if (!html.includes('data-pagefind-body') && !rel.endsWith('404.html')) {
		fail(`${rel} is missing data-pagefind-body.`);
	}

	const weightMatch = html.match(/data-pagefind-weight="([0-9.]+)"/);
	const dateMatch = html.match(/data-pagefind-sort="date:([0-9]{4}-[0-9]{2}-[0-9]{2})"/);
	if (weightMatch) {
		weightedPages.push({
			file: rel,
			weight: Number(weightMatch[1]),
			date: dateMatch?.[1] ?? null,
		});
	}

	const resourceTags = html.match(/<(?:script|link|img|source|iframe)\b[^>]*>/gi) ?? [];
	for (const tag of resourceTags) {
		const urlMatch = tag.match(/\b(?:src|href)=["']([^"']+)["']/i);
		if (!urlMatch) continue;
		const url = urlMatch[1];
		if (!/^https?:\/\//i.test(url) && !url.startsWith('//')) continue;
		if (ALLOWED_ABSOLUTE_URLS.some((pattern) => pattern.test(url))) continue;
		fail(`${rel} loads an external resource: ${url}`);
	}

	if (EXTERNAL_RESOURCE.test(html) && /fonts\.googleapis|fonts\.gstatic|cdn\.|unpkg\.com|jsdelivr/i.test(html)) {
		fail(`${rel} references a CDN or remote font host.`);
	}
}

for (const file of files.filter((path) => /\.(css|js|svg)$/.test(path))) {
	const text = readFileSync(file, 'utf8');
	if (/fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com|cdnjs\.cloudflare/i.test(text)) {
		fail(`${relative(distDir, file)} references a CDN or remote font host.`);
	}
}

const dated = weightedPages.filter((page) => page.date);
if (dated.length < 2) {
	fail('Expected at least two built pages with data-pagefind-weight and a date stamp.');
}

dated.sort((a, b) => (a.date < b.date ? 1 : -1));
const newest = dated[0];
const oldest = dated[dated.length - 1];
if (!(newest.weight > oldest.weight)) {
	fail(
		`Recency weights did not prefer the newer page (${newest.file} ${newest.date} weight ${newest.weight} vs ${oldest.file} ${oldest.date} weight ${oldest.weight}).`,
	);
}

if (process.exitCode) {
	process.exit(process.exitCode);
}

console.log(`Checked ${htmlFiles.length} HTML files and ${files.length} built assets.`);
console.log('Pagefind index present:', existsSync(pagefindDir));
console.log('Recency weights (newest first):');
for (const page of dated) {
	console.log(`  ${page.date}  weight=${page.weight.toFixed(2)}  ${page.file}`);
}
console.log('No external CDN or remote font references found.');
