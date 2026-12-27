import type { NextRequest } from "next/server";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { getDocMarkdown } from "@/features/doc/data/markdown";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";

const EXTENSION = ".md";

export async function generateStaticParams() {
	const docs = await getDocsByCategory(BLOG_CATEGORY);
	return docs.map((doc) => ({ slug: `${doc.slug}${EXTENSION}` }));
}

export async function GET(
	_request: NextRequest,
	{ params }: { params: Promise<{ slug: string }> }
) {
	const { slug: param } = await params;

	if (!param.endsWith(EXTENSION)) {
		return new Response("Not Found", { status: 404 });
	}

	const slug = param.slice(0, -EXTENSION.length);
	const docs = await getDocsByCategory(BLOG_CATEGORY);

	if (!docs.some((doc) => doc.slug === slug)) {
		return new Response("Not Found", { status: 404 });
	}

	return new Response(await getDocMarkdown(BLOG_CATEGORY, slug), {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			"Content-Disposition": "inline",
			"X-Robots-Tag": "noindex",
		},
	});
}
