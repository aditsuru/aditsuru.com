import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/metadata";
import { STATIC_ROUTES } from "@/config/routes";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import { getDocPath } from "@/features/doc/lib/url";

const absolute = (path: string) => new URL(path, SITE_URL).toString();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const docs = await getDocsByCategory(BLOG_CATEGORY);

	const posts = docs.map((doc) => ({
		url: absolute(getDocPath(BLOG_CATEGORY, doc.slug)),
		lastModified: doc.metadata.updatedAt ?? doc.metadata.createdAt,
	}));

	const latest = posts
		.map((p) => p.lastModified)
		.sort()
		.at(-1);

	return [
		...STATIC_ROUTES.map(({ path, lastModified }) => ({
			url: absolute(path),
			lastModified,
		})),
		{ url: absolute("/blog"), lastModified: latest },
		...posts,
	];
}
