// 1. Relative URL normalizer (no `/raw/` added, preserves whatever prefix & extension you pass)

import { env } from "@/env";

// "blog/post"         -> "/blog/post"
export function getRelativeUrl(slug: string): string {
	const clean = slug.replace(/^\/+/, "");
	return `/${clean}`;
}

export function getRawUrl(slug: string): string {
	const clean = slug.replace(/^\/+/, "");
	if (clean === "raw" || clean.startsWith("raw/")) {
		return `/${clean}`;
	}
	return `/raw/blog/${clean}.md`;
}

export function getAbsoluteUrl(slug: string, origin?: string): string {
	if (/^https?:\/\//i.test(slug)) return slug;

	const path = getRelativeUrl(slug);
	const base =
		origin ??
		(typeof window !== "undefined"
			? window.location.origin
			: env.NEXT_PUBLIC_APP_URL);

	return new URL(path, base).toString();
}
