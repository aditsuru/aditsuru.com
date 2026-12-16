const DAY_MS = 86_400_000;
const NEW_WINDOW_DAYS = 14;
const UPDATED_WINDOW_DAYS = 7;

export type BlogBadge = "new" | "updated" | null;

export function getPostBadge(
	metadata: { createdAt: string; updatedAt?: string },
	now: number
): BlogBadge {
	const created = Date.parse(metadata.createdAt);

	if (now - created <= NEW_WINDOW_DAYS * DAY_MS) return "new";

	if (metadata.updatedAt) {
		const updated = Date.parse(metadata.updatedAt);
		if (updated > created && now - updated <= UPDATED_WINDOW_DAYS * DAY_MS) {
			return "updated";
		}
	}

	return null;
}

export function buildBlogUrl(slug: string) {
	return `/blog/${slug}`;
}
