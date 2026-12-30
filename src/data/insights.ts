import "server-only";

import { format, subDays } from "date-fns";
import { cacheLife } from "next/cache";
import { env } from "@/env";

const POSTHOG_HOST = "https://us.posthog.com";
const DAYS = 30;

export type InsightsSummary = {
	visitors: number;
	views: number;
	pagesPerSession: number;
	sessionDuration: number; // seconds
};

export type InsightsPoint = {
	date: string; // "YYYY-MM-DD"
	views: number;
	visitors: number;
};

export type InsightsData = {
	summary: InsightsSummary;
	series: InsightsPoint[];
};

type EndpointResponse = {
	results: unknown[][];
	columns: string[];
};

export async function runEndpoint(
	name: string
): Promise<EndpointResponse | null> {
	const projectId = env.POSTHOG_PROJECT_ID;
	const apiKey = env.POSTHOG_API_KEY;

	if (!projectId || !apiKey) return null;

	const res = await fetch(
		`${POSTHOG_HOST}/api/projects/${projectId}/endpoints/${name}/run`,
		{
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ refresh: "cache" }),
		}
	);

	if (!res.ok) {
		console.error(`[insights] PostHog endpoint "${name}" failed:`, res.status);
		return null;
	}

	return (await res.json()) as EndpointResponse;
}

function buildDailySeries(rows: unknown[][]): InsightsPoint[] {
	const byDay = new Map<string, { views: number; visitors: number }>();

	for (const row of rows) {
		const day = String(row[0]).slice(0, 10);
		byDay.set(day, {
			views: Number(row[1] ?? 0),
			visitors: Number(row[2] ?? 0),
		});
	}

	const today = new Date();
	return Array.from({ length: DAYS }, (_, i) => {
		const date = format(subDays(today, DAYS - 1 - i), "yyyy-MM-dd");
		const entry = byDay.get(date);
		return {
			date,
			views: entry?.views ?? 0,
			visitors: entry?.visitors ?? 0,
		};
	});
}

async function loadInsights(): Promise<InsightsData | null> {
	try {
		const [summaryRes, dailyRes] = await Promise.all([
			runEndpoint("insights_summary"),
			runEndpoint("insights_daily"),
		]);

		if (!summaryRes || !dailyRes) return null;

		const [visitors = 0, views = 0, pagesPerSession = 0, sessionDuration = 0] =
			summaryRes.results[0] ?? [];

		return {
			summary: {
				visitors: Number(visitors),
				views: Number(views),
				pagesPerSession: Number(pagesPerSession),
				sessionDuration: Number(sessionDuration),
			},
			series: buildDailySeries(dailyRes.results),
		};
	} catch (error) {
		console.error("[insights] Failed to load PostHog insights:", error);
		return null;
	}
}

export async function getInsights(): Promise<InsightsData | null> {
	"use cache";

	const data = await loadInsights();

	// Retry failures soon, keep good data for about an hour.
	if (data) {
		cacheLife("hours");
	} else {
		cacheLife("minutes");
	}

	return data;
}
