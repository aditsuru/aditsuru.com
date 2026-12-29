import { cacheLife } from "next/cache";
import type { Activity } from "@/components/primitive/contribution-graph";

type GitHubContributionsResponse = {
	contributions: Activity[];
};

export async function getCachedContributions(username: string) {
	"use cache";
	try {
		const apiUrl = process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL;
		const res = await fetch(`${apiUrl}/${username}?y=last`);
		if (!res.ok) throw new Error(`Status ${res.status}`);
		const data = (await res.json()) as GitHubContributionsResponse;
		cacheLife("days");
		return data.contributions ?? [];
	} catch (error) {
		console.error("[contributions] Fetch failed:", error);
		cacheLife("minutes");
		return [];
	}
}
