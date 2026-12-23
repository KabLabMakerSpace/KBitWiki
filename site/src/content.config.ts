import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/**
				 * Optional publication or content date. Used for Pagefind recency
				 * weighting when `lastUpdated` is not set.
				 */
				date: z.coerce.date().optional(),
			}),
		}),
	}),
};
