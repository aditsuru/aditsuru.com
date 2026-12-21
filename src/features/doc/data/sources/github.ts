import { cacheLife } from "next/cache";
import { DOC_GITHUB_CONFIG } from "@/config/site";
import { env } from "@/env";
import type { SourceFile } from "@/features/doc/types/sources";

const { OWNER, REPO, BRANCH } = DOC_GITHUB_CONFIG;

const headers = {
	Accept: "application/vnd.github+json",
	Authorization: `Bearer ${env.GITHUB_TOKEN}`,
	"X-GitHub-Api-Version": "2026-03-10",
};

type TreeEntry = {
	path: string;
	type: "blob" | "tree";
	sha: string;
	size?: number;
};

async function getTree(): Promise<TreeEntry[]> {
	const res = await fetch(
		`https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`,
		{ headers }
	);

	if (!res.ok) throw new Error(`Tree fetch failed: ${res.status}`);

	const data = await res.json();

	if (data.truncated) {
		console.warn("Tree truncated. Walk sub-trees non-recursively instead.");
	}

	return (data.tree as TreeEntry[]).filter(
		(e) => e.type === "blob" && e.path.endsWith(".mdx")
	);
}

export async function getSource(sha: string): Promise<string> {
	"use cache";
	cacheLife("max");

	const res = await fetch(
		`https://api.github.com/repos/${OWNER}/${REPO}/git/blobs/${sha}`,
		{ headers: { ...headers, Accept: "application/vnd.github.raw+json" } }
	);

	if (!res.ok) throw new Error(`Blob fetch failed for ${sha}: ${res.status}`);

	return res.text();
}

export async function listGithubFiles(): Promise<SourceFile[]> {
	const tree = await getTree();

	return tree.map((entry) => ({
		path: entry.path,
		read: () => getSource(entry.sha),
	}));
}
