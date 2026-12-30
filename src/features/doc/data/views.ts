import "server-only";

import { cacheLife } from "next/cache";
import { runEndpoint } from "@/data/insights";

async function getAllViews(): Promise<Record<string, number> | null> {
	"use cache";

	try {
		const response = await runEndpoint("blog_views");

		if (response) {
			cacheLife("hours");

			return Object.fromEntries(
				response.results.map(([path, views]) => [String(path), Number(views)])
			);
		}
	} catch (error) {
		console.error("[views] Failed to load post views:", error);
	}

	cacheLife("minutes");
	return null;
}

// `null` means views are unavailable, which is different from zero.
export async function getPostViews(path: string): Promise<number | null> {
	const views = await getAllViews();
	return views === null ? null : (views[path] ?? 0);
}
