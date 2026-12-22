/** biome-ignore-all lint/style/noNonNullAssertion: none */
import "server-only";

import matter from "gray-matter";
import { cacheLife, cacheTag } from "next/cache";
import { DOC_GITHUB_CONFIG } from "@/config/site";
import { env } from "@/env";
import { listGithubFiles } from "@/features/doc/data/sources/github";
import { listLocalFiles } from "@/features/doc/data/sources/local";
import { type Doc, frontmatterSchema } from "@/features/doc/types/document";

const { CACHE_TAG } = DOC_GITHUB_CONFIG;

const BATCH_SIZE = 10;

const INCLUDE_DRAFTS = process.env.NODE_ENV === "development";

function listFiles() {
	const localDir = env.CONTENT_LOCAL_DIR;

	return process.env.NODE_ENV === "development" && localDir
		? listLocalFiles(localDir)
		: listGithubFiles();
}

export async function getDocs(): Promise<Doc[]> {
	"use cache";
	cacheLife("max");
	cacheTag(CACHE_TAG);

	const files = await listFiles();

	const docs = (
		await mapInBatches(files, BATCH_SIZE, async (file) => {
			const parts = file.path.replace(/\.mdx$/, "").split("/");
			const category = parts.at(-2);

			if (!category) {
				console.error(`[docs] Skipping ${file.path}: no category folder`);
				return null;
			}

			const parsed = parseDoc(await file.read(), file.path);
			if (!parsed) return null;

			return {
				slug: parts.at(-1)!,
				content: parsed.content,
				metadata: { ...parsed.metadata, category },
			};
		})
	).filter(
		(d): d is NonNullable<typeof d> =>
			d !== null && (INCLUDE_DRAFTS || d.metadata.draft !== true)
	);

	return sortDocs(docs);
}

export async function getDocsByCategory(category: string) {
	return (await getDocs()).filter((doc) => doc.metadata.category === category);
}

export function findNeighbour(docs: Doc[], slug: string) {
	const len = docs.length;

	for (let i = 0; i < len; ++i) {
		if (docs[i].slug === slug) {
			return {
				previous: i > 0 ? docs[i - 1] : null,
				next: i < len - 1 ? docs[i + 1] : null,
			};
		}
	}

	return { previous: null, next: null };
}

function parseDoc(raw: string, path: string) {
	let file: matter.GrayMatterFile<string>;
	try {
		file = matter(raw);
	} catch (error) {
		console.error(`[docs] Skipping ${path}: invalid YAML`, error);
		return null;
	}

	const result = frontmatterSchema.safeParse(file.data);

	if (!result.success) {
		const problems = result.error.issues
			.map((i) => `${i.path.map(String).join(".") || "(root)"}: ${i.message}`)
			.join("; ");
		console.error(`[docs] Skipping ${path}: ${problems}`);
		return null;
	}

	return { metadata: result.data, content: file.content };
}

function toTime(value: string | Date): number {
	const t = new Date(value).getTime();
	return Number.isNaN(t) ? 0 : t;
}

function sortDocs(docs: Doc[]): Doc[] {
	return [...docs].sort((a, b) => {
		const pinDiff = Number(!!b.metadata.pinned) - Number(!!a.metadata.pinned);
		if (pinDiff !== 0) return pinDiff; // pinned docs first

		return toTime(b.metadata.createdAt) - toTime(a.metadata.createdAt); // latest first
	});
}

async function mapInBatches<T, R>(
	items: T[],
	size: number,
	fn: (item: T) => Promise<R>
): Promise<R[]> {
	const results: R[] = [];
	for (let i = 0; i < items.length; i += size) {
		const batch = items.slice(i, i + size);
		results.push(...(await Promise.all(batch.map(fn))));
	}
	return results;
}
