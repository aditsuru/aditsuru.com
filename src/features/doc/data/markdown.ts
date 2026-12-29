import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkMdx from "remark-mdx";
import { DOC_GITHUB_CONFIG } from "@/config/site";
import { USER } from "@/data/user";
import { env } from "@/env";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { getDocPath } from "@/features/doc/lib/url";
import type { Doc } from "@/features/doc/types/document";
import { absoluteUrl } from "@/lib/url";

type MdNode = {
	type: string;
	name?: string | null;
	url?: string;
	alt?: string | null;
	value?: string;
	depth?: number;
	attributes?: { type: string; name?: string; value?: unknown }[];
	children?: MdNode[];
	lang?: string | null;
	meta?: string | null;
};

const siteUrl = env.NEXT_PUBLIC_APP_URL;
const cdnUrl = env.NEXT_PUBLIC_CDN_URL;

const parser = remark().use(remarkMdx).use(remarkGfm).use(remarkMath);
const serializer = remark().use(remarkGfm).use(remarkMath);

const PHRASING = new Set([
	"text",
	"emphasis",
	"strong",
	"delete",
	"inlineCode",
	"break",
	"link",
	"image",
	"linkReference",
	"imageReference",
	"footnoteReference",
]);

const SCHEME = /^[a-z][a-z0-9+.-]*:/i;

function absolute(url: string, base: string) {
	if (SCHEME.test(url) || url.startsWith("//") || url.startsWith("#")) {
		return url;
	}

	return new URL(
		url.replace(/^\/+/, ""),
		base.endsWith("/") ? base : `${base}/`
	).toString();
}

function linkUrl(url: string) {
	return url.startsWith("/") ? absolute(url, siteUrl) : url;
}

function imageUrl(url: string) {
	return absolute(url, cdnUrl);
}

function text(value: string): MdNode {
	return { type: "text", value };
}

function strong(value: string): MdNode {
	return { type: "strong", children: [text(value)] };
}

function paragraph(children: MdNode[]): MdNode {
	return { type: "paragraph", children };
}

function link(url: string, label: string): MdNode {
	return { type: "link", url, children: [text(label)] };
}

function getAttr(node: MdNode, name: string) {
	const attr = node.attributes?.find(
		(a) => a.type === "mdxJsxAttribute" && a.name === name
	);

	return typeof attr?.value === "string" ? attr.value : undefined;
}

/** Wrap runs of inline nodes in paragraphs so block containers stay valid. */
function toBlocks(nodes: MdNode[]): MdNode[] {
	const out: MdNode[] = [];
	let run: MdNode[] = [];

	const flush = () => {
		if (run.length > 0) {
			out.push(paragraph(run));
			run = [];
		}
	};

	for (const node of nodes) {
		if (PHRASING.has(node.type)) {
			run.push(node);
		} else {
			flush();
			out.push(node);
		}
	}

	flush();
	return out;
}

/** Inline content of nodes, for places that only accept inline children. */
function inlineOf(nodes: MdNode[]): MdNode[] {
	return nodes.flatMap((node) => {
		if (PHRASING.has(node.type)) return [node];
		if (node.type === "paragraph") return node.children ?? [];
		return [];
	});
}

function convertElement(node: MdNode): MdNode[] {
	const children = convertAll(node.children ?? []);
	const inline = node.type === "mdxJsxTextElement";
	const wrap = (n: MdNode) => (inline ? [n] : [paragraph([n])]);

	switch (node.name) {
		case "Callout": {
			if (inline) return children;

			const title = getAttr(node, "title");
			const body = toBlocks(children);

			return [
				{
					type: "blockquote",
					children: title ? [paragraph([strong(title)]), ...body] : body,
				},
			];
		}

		case "YouTubeEmbed": {
			const id = getAttr(node, "videoId");
			if (!id) return [];

			return wrap(
				link(
					`https://www.youtube.com/watch?v=${id}`,
					getAttr(node, "title") ?? "YouTube video"
				)
			);
		}

		case "IframeEmbed": {
			const src = getAttr(node, "src");
			if (!src) return [];

			return wrap(link(linkUrl(src), getAttr(node, "title") ?? src));
		}

		case "FramedImage": {
			const src = getAttr(node, "src");
			if (!src) return [];

			return wrap({
				type: "image",
				url: imageUrl(src),
				alt: getAttr(node, "alt") ?? "",
			});
		}

		case "Step":
			return [{ type: "heading", depth: 3, children: inlineOf(children) }];

		case "TabsContent": {
			const label = getAttr(node, "value");
			const body = toBlocks(children);

			return label ? [paragraph([strong(label)]), ...body] : body;
		}

		case "TabsList":
		case "TabsTrigger":
		case "TabsIndicator":
		case "TabsListInstallType":
			return [];

		case "code":
			return [convertCode(node)];

		default:
			// Unknown or purely structural components (Steps, Tabs, fragments):
			// keep what's inside, drop the tag.
			return inline ? children : toBlocks(children);
	}
}

/** Drop display-only fence options, and lines marked with remove={}. */
function convertCode(node: MdNode): MdNode {
	const meta = node.meta ?? "";
	const title = meta.match(/title=(?:"[^"]*"|'[^']*')/)?.[0];
	const ranges = meta.match(/remove=\{([\d,\s-]+)\}/)?.[1];
	const removed = new Set<number>();

	for (const part of ranges?.split(",") ?? []) {
		const [start, end = start] = part.split("-").map(Number);
		if (!start) continue;
		for (let line = start; line <= end; line++) removed.add(line);
	}

	const value = (node.value ?? "")
		.split("\n")
		.filter((_, index) => !removed.has(index + 1))
		.join("\n");

	return { ...node, meta: title ?? null, value };
}

function convertNode(node: MdNode): MdNode[] {
	switch (node.type) {
		case "mdxjsEsm":
		case "mdxFlowExpression":
		case "mdxTextExpression":
			return [];

		case "mdxJsxFlowElement":
		case "mdxJsxTextElement":
			return convertElement(node);

		case "image":
			return [{ ...node, url: imageUrl(node.url ?? "") }];

		case "link":
			return [
				{
					...node,
					url: linkUrl(node.url ?? ""),
					children: convertAll(node.children ?? []),
				},
			];

		case "paragraph": {
			const children = convertAll(node.children ?? []);
			return children.length > 0 ? [{ ...node, children }] : [];
		}

		default:
			return [
				node.children ? { ...node, children: convertAll(node.children) } : node,
			];
	}
}

function convertAll(nodes: MdNode[]): MdNode[] {
	return nodes.flatMap((node) => convertNode(node));
}

function convertBody(source: string) {
	const tree = parser.parse(source) as unknown as MdNode;
	tree.children = convertAll(tree.children ?? []);

	return serializer
		.stringify(tree as unknown as Parameters<typeof serializer.stringify>[0])
		.trim();
}

export function docToMarkdown(doc: Doc) {
	const { title, description, createdAt, updatedAt } = doc.metadata;

	const header = [
		`# ${title}`,
		"",
		`> ${description}`,
		"",
		`- Author: ${USER.fullName}`,
		`- URL: ${absoluteUrl(getDocPath(doc.metadata.category, doc.slug))}`,
		`- Published: ${createdAt.slice(0, 10)}`,
		...(updatedAt ? [`- Updated: ${updatedAt.slice(0, 10)}`] : []),
	];

	return `${header.join("\n")}\n\n${convertBody(doc.content)}\n`;
}

export async function getDocMarkdown(category: string, slug: string) {
	"use cache";
	cacheLife("max");
	cacheTag(DOC_GITHUB_CONFIG.CACHE_TAG);

	const doc = (await getDocsByCategory(category)).find((d) => d.slug === slug);

	if (!doc) {
		throw new Error(`[docs] No markdown for ${category}/${slug}`);
	}

	return docToMarkdown(doc);
}
