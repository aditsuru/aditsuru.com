import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import type { SourceFile } from "@/features/doc/types/sources";

async function walk(root: string, base = ""): Promise<string[]> {
	const entries = await fs.readdir(path.join(root, base), {
		withFileTypes: true,
	});

	const nested = await Promise.all(
		entries.map(async (entry) => {
			if (entry.name === ".git" || entry.name === "node_modules") return [];

			const relative = base ? `${base}/${entry.name}` : entry.name;

			if (entry.isDirectory()) return walk(root, relative);

			return entry.name.endsWith(".mdx") ? [relative] : [];
		})
	);

	return nested.flat();
}

export async function listLocalFiles(root: string): Promise<SourceFile[]> {
	const paths = await walk(root);

	return paths.map((file) => ({
		path: file,
		read: () => fs.readFile(path.join(root, file), "utf8"),
	}));
}
