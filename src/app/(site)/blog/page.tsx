import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogGrid } from "@/components/features/blog/blog-grid";
import { PostList } from "@/components/features/blog/post-list";
import { PostListWithSearch } from "@/components/features/blog/post-list-with-search";
import { PostSearchInput } from "@/components/features/blog/post-search-input";
import { PageHeader } from "@/components/layout/page";
import {
	Panel,
	PanelContent,
	PanelDivider,
	PanelHeader,
	PanelStripeDivider,
	PanelTitle,
	PanelTitleSup,
} from "@/components/layout/panel";
import { PERSON_ID } from "@/config/json-ld";
import { sharedOpenGraph } from "@/config/metadata";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import { getDocPath } from "@/features/doc/lib/url";
import type { Doc } from "@/features/doc/types/document";
import { breadcrumbs, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/url";

const title = "Blog";
const description =
	"My public notebook covering Next.js templates, project management, and research—plus personal wins, reflections, and stories from figuring things out.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/blog" },
	openGraph: {
		...sharedOpenGraph,
		type: "website",
		url: "/blog",
	},
};

export default async function Page() {
	const posts = await getDocsByCategory(BLOG_CATEGORY);
	const items = posts.map((p) => ({ slug: p.slug, metadata: p.metadata })); // no content

	return (
		<>
			<JsonLdScript
				data={{
					"@context": "https://schema.org",
					"@type": "Blog",
					name: "Blog",
					url: absoluteUrl("/blog"),
					author: { "@id": PERSON_ID },
					blogPost: posts.map((p) => ({
						"@type": "BlogPosting",
						headline: p.metadata.title,
						url: absoluteUrl(getDocPath(BLOG_CATEGORY, p.slug)),
					})),
				}}
			/>
			<JsonLdScript data={breadcrumbs([{ name: "Blog", path: "/blog" }])} />

			<PageHeader
				eyebrow="Blog"
				title="Stories, notes, and things I learn along the way."
			/>
			<PanelStripeDivider />

			<Panel>
				<PanelContent>
					<Suspense fallback={<div className="h-8" />}>
						<PostSearchInput />
					</Suspense>
				</PanelContent>
			</Panel>

			<PanelDivider />
			<Suspense fallback={<BlogSections posts={posts} />}>
				<PostListWithSearch posts={items}>
					<BlogSections posts={posts} />
				</PostListWithSearch>
			</Suspense>
		</>
	);
}

function BlogSections({ posts }: { posts: Doc[] }) {
	const featured = posts.filter((p) => p.metadata.featured);
	const others = posts.filter((p) => !p.metadata.featured);

	if (posts.length === 0) {
		return (
			<div className="screen-line-top screen-line-bottom flex justify-center py-12">
				<p className="type-2 font-mono">
					New posts will appear here once published.
				</p>
			</div>
		);
	}

	return (
		<>
			{featured.length > 0 && (
				<>
					<PanelHeader className="screen-line-bottom-none screen-line-top">
						<PanelTitle>
							Featured
							<PanelTitleSup>({featured.length})</PanelTitleSup>
						</PanelTitle>
					</PanelHeader>

					<BlogGrid>
						<PostList posts={featured} loading="eager" />
					</BlogGrid>
				</>
			)}

			{others.length > 0 && (
				<>
					{featured.length > 0 && <PanelDivider />}

					<PanelHeader className="screen-line-bottom-none screen-line-top">
						<PanelTitle>
							All Posts
							<PanelTitleSup>({others.length})</PanelTitleSup>
						</PanelTitle>
					</PanelHeader>

					<BlogGrid>
						<PostList
							posts={others}
							loading={featured.length > 0 ? "lazy" : "eager"}
						/>
					</BlogGrid>
				</>
			)}
		</>
	);
}
