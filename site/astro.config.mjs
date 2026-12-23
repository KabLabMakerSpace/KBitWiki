// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Static output only. The Pi Zero W hotspot has no internet, so every asset
// must be produced locally and copied onto the USB thumb drive as-is.
export default defineConfig({
	site: 'http://kbitwiki.local',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'KBitWiki',
			description:
				'Offline makerspace wiki served from a Raspberry Pi Zero W Wi-Fi hotspot.',
			logo: {
				src: './src/assets/kbitwiki-logo.svg',
				alt: 'KBitWiki',
			},
			favicon: '/favicon.svg',
			lastUpdated: true,
			pagination: true,
			customCss: ['./src/styles/custom.css'],
			components: {
				// Adds Pagefind recency weights from lastUpdated / date frontmatter.
				MarkdownContent: './src/components/MarkdownContent.astro',
			},
			sidebar: [
				{
					label: 'Guides',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Hardware',
					items: [{ autogenerate: { directory: 'hardware' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Notes',
					items: [{ autogenerate: { directory: 'notes' } }],
				},
			],
		}),
	],
});
