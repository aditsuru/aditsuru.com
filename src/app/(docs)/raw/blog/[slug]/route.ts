import type { NextRequest } from "next/server";
import { getDocs } from "@/features/doc/data/documents";
import { docToMarkdown } from "@/features/doc/data/raw";

export async function GET(
	_request: NextRequest,
	{ params }: { params: Promise<{ slug: string }> }
) {
	const { slug } = await params;
	const cleanSlug = slug.replace(".md", "");

	const post = [...(await getDocs())].find((p) => p.slug === cleanSlug);

	if (!post) {
		return new Response("Not Found", { status: 404 });
	}

	const markdown = docToMarkdown({
		content: post.content,
		metadata: post.metadata,
		slug,
	});

	return new Response(markdown, {
		status: 200,
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
			"Content-Disposition": "inline",
		},
	});
}
