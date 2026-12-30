import type { MetadataRoute } from "next";
import { STATIC_ROUTES } from "@/config/routes";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import { getDocPath } from "@/features/doc/lib/url";
import { absoluteUrl } from "@/lib/url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const docs = await getDocsByCategory(BLOG_CATEGORY);

	const posts = docs.map((doc) => ({
		url: absoluteUrl(getDocPath(BLOG_CATEGORY, doc.slug)),
		lastModified: doc.metadata.updatedAt ?? doc.metadata.createdAt,
	}));

	const blogPageUpdated = "2026-12-30";
	const latest = [blogPageUpdated, ...posts.map((p) => p.lastModified)]
		.sort()
		.at(-1);

	return [
		...STATIC_ROUTES.map(({ path, lastModified }) => ({
			url: absoluteUrl(path),
			lastModified,
		})),
		{ url: absoluteUrl("/blog"), lastModified: latest },
		...posts,
	];
}
