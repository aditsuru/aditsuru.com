import { cacheLife } from "next/cache";
import * as React from "react";
// Change this to wherever your icons live
import { getIconForLanguageExtension } from "@/components/icons";
import { MdxCommandBlock } from "@/features/doc/components/mdx-command-block";
import { highlightCode } from "@/lib/highlighter";
import { MdxCodeBlockView } from "./mdx-code-block-view";

async function highlightCached(code: string, language: string) {
	"use cache";
	cacheLife("max");

	return highlightCode(code, language);
}

/** "1,3-5" -> Set {1, 3, 4, 5} */
function parseRanges(value = "") {
	const lines = new Set<number>();

	for (const part of value.split(",")) {
		const [start, end = start] = part.split("-").map(Number);
		if (!start) continue;
		for (let line = start; line <= end; line++) lines.add(line);
	}

	return lines;
}

function parseMeta(meta: string) {
	let rest = meta;

	// Each match is removed, so words inside a title are never read as flags
	const take = (pattern: RegExp) => {
		const match = rest.match(pattern);
		if (match) rest = rest.replace(match[0], " ");
		return match;
	};

	const title = take(/title=(?:"([^"]*)"|'([^']*)')/);
	const startLine = take(/startLine=\{?(\d+)\}?/);
	const added = take(/add=\{([\d,\s-]+)\}/);
	const removed = take(/remove=\{([\d,\s-]+)\}/);
	const highlighted = take(/\{([\d,\s-]+)\}/);

	const flag = (name: string, fallback = false) => {
		const match = rest.match(
			new RegExp(`(?:^|\\s)${name}(?:=\\{?(true|false)\\}?)?(?=\\s|$)`)
		);
		if (!match) return fallback;
		return match[1] !== "false";
	};

	return {
		title: title?.[1] ?? title?.[2],
		startLine: startLine ? Number(startLine[1]) : 1,
		added: parseRanges(added?.[1]),
		removed: parseRanges(removed?.[1]),
		highlighted: parseRanges(highlighted?.[1]),
		lineNumbers: flag("lineNumbers") || Boolean(startLine),
		copy: flag("copy", true),
		wrap: flag("wrap"),
		download: flag("download"),
		pm: flag("pm"),
	};
}

type CodeProps = {
	className?: string;
	children?: React.ReactNode;
	metastring?: string;
};

export async function MdxCodeBlock({
	children,
	...props
}: React.ComponentProps<"pre">) {
	if (!React.isValidElement<CodeProps>(children)) {
		return <pre {...props}>{children}</pre>;
	}

	const { className, metastring = "", children: source } = children.props;
	const language = className?.match(/language-(\S+)/)?.[1] ?? "text";
	const code = String(source ?? "").replace(/\n$/, "");
	const { title, added, removed, highlighted, ...options } =
		parseMeta(metastring);

	if (parseMeta(metastring).pm) {
		return <MdxCommandBlock command={code.trim()} />;
	}

	const cleanCode = code
		.split("\n")
		.filter((_, index) => !removed.has(index + 1))
		.join("\n");

	const highlightedLines =
		(await highlightCached(code, language)) ?? code.split("\n");

	const lines = highlightedLines.map((content, index) => {
		const number = index + 1;
		const variant = added.has(number)
			? ("added" as const)
			: removed.has(number)
				? ("removed" as const)
				: highlighted.has(number)
					? ("highlighted" as const)
					: ("default" as const);

		return { content, variant };
	});

	const basename = title?.split("/").pop();
	const filename = basename?.includes(".")
		? basename
		: `code.${language === "text" ? "txt" : language}`;

	return (
		<MdxCodeBlockView
			{...options}
			code={cleanCode}
			filename={filename}
			icon={getIconForLanguageExtension(language)}
			lines={lines}
			title={title}
		/>
	);
}
