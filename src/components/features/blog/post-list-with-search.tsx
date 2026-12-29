"use client";

import type { ReactNode } from "react";
import { BlogGrid } from "@/components/features/blog/blog-grid";
import { PostList } from "@/components/features/blog/post-list";
import type { DocListItem } from "@/features/doc/types/document";
import { useFilteredPosts } from "./hooks/use-filtered-posts";
import { useSearchQuery } from "./hooks/use-search-query";

export function PostListWithSearch({
	posts,
	children,
}: {
	posts: DocListItem[];
	children: ReactNode; // the normal featured/all sections, rendered on the server
}) {
	const { query } = useSearchQuery();
	const filtered = useFilteredPosts(posts);
	const trimmed = query.trim();
	const status = !trimmed
		? ""
		: filtered.length === 0
			? "No matching posts found."
			: `${filtered.length} ${filtered.length === 1 ? "post" : "posts"} found.`;

	if (!query.trim()) return <>{children}</>;

	return (
		<>
			<div role="status" className="sr-only">
				{status}
			</div>

			<h2 className="sr-only">Search results</h2>

			{!trimmed ? (
				children
			) : filtered.length > 0 ? (
				<BlogGrid>
					<PostList posts={filtered} />
				</BlogGrid>
			) : (
				<div className="flex justify-center py-12 screen-line-bottom screen-line-top">
					<p className="font-mono type-2">No matching posts found.</p>
				</div>
			)}
		</>
	);
}
