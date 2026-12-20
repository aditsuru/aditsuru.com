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
import { getDocsByCategory } from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import type { Doc } from "@/features/doc/types/document";

export default async function Page() {
	const posts = await getDocsByCategory(BLOG_CATEGORY);
	const items = posts.map((p) => ({ slug: p.slug, metadata: p.metadata })); // no content

	return (
		<div>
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
		</div>
	);
}

function BlogSections({ posts }: { posts: Doc[] }) {
	const featured = posts.filter((p) => p.metadata.featured);
	const others = posts.filter((p) => !p.metadata.featured);

	if (posts.length === 0) {
		return (
			<li className="screen-line-top screen-line-bottom flex justify-center py-12">
				<p className="type-2 font-mono">
					New posts will appear here once published.
				</p>
			</li>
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
