/**
 * Pagefind recency weighting for KBitWiki.
 *
 * Pagefind ranks matches with `data-pagefind-weight` on a quadratic scale
 * (0.0–10.0). A modest 1.0–2.0 range prefers newer pages without letting
 * recency overwhelm a stronger keyword match on an older page.
 *
 * Date source, in order:
 * 1. `lastUpdated` frontmatter (Date)
 * 2. `date` frontmatter
 * 3. Starlight git `lastUpdated` when enabled
 * 4. Fallback weight 1.0 when no date is available
 */

export const MIN_RECENCY_WEIGHT = 1.0;
export const MAX_RECENCY_WEIGHT = 2.0;
/** Weight falls from MAX to MIN over this many days, then stays at MIN. */
export const RECENCY_WINDOW_DAYS = 730;

const MS_PER_DAY = 86_400_000;

export function resolvePageDate(
	data: { lastUpdated?: unknown; date?: unknown },
	routeLastUpdated?: Date,
): Date | undefined {
	if (data.lastUpdated instanceof Date && !Number.isNaN(data.lastUpdated.valueOf())) {
		return data.lastUpdated;
	}
	if (data.date instanceof Date && !Number.isNaN(data.date.valueOf())) {
		return data.date;
	}
	if (routeLastUpdated instanceof Date && !Number.isNaN(routeLastUpdated.valueOf())) {
		return routeLastUpdated;
	}
	return undefined;
}

export function recencyWeight(date: Date | undefined, now: Date = new Date()): number {
	if (!date) return MIN_RECENCY_WEIGHT;

	const ageDays = Math.max(0, (now.getTime() - date.getTime()) / MS_PER_DAY);
	const freshness = Math.max(0, 1 - ageDays / RECENCY_WINDOW_DAYS);
	const weight =
		MIN_RECENCY_WEIGHT + (MAX_RECENCY_WEIGHT - MIN_RECENCY_WEIGHT) * freshness;

	return Math.round(weight * 100) / 100;
}

export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}
