import { PostItem } from "@/components/features/blog/post-item";
import type { DocListItem } from "@/features/doc/types/document";

function PostList({
	posts,
	loading = "lazy",
}: {
	posts: DocListItem[];
	loading?: "eager" | "lazy";
}) {
	return (
		<>
			{posts.map((post, index) => (
				<PostItem
					key={post.slug}
					{...post}
					loading={
						loading === "eager" ? (index <= 3 ? "eager" : "lazy") : "lazy"
					}
				/>
			))}
		</>
	);
}

export { PostList };
