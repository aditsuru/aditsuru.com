import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { BlogGrid } from "@/components/features/blog/blog-grid";
import { PostList } from "@/components/features/blog/post-list";
import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
	PanelTitleSup,
} from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { Button } from "@/components/ui/button";
import { getDocsByCategory } from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";

const ID = "blog";

async function FeaturedBlogList() {
	const posts = await getDocsByCategory(BLOG_CATEGORY);

	const featured = [...posts].filter((item) => item.metadata.featured);

	return (
		<Panel id={ID}>
			<PanelHeader className="screen-line-bottom-none">
				<PanelTitle>
					Blog
					<PanelTitleSup>({posts.length})</PanelTitleSup>
					<PanelTitleCopy id={ID} />
				</PanelTitle>
			</PanelHeader>
			<PanelContent className="p-0">
				{featured.length > 0 ? (
					<BlogGrid>
						<PostList posts={featured.slice(0, 4)} />
					</BlogGrid>
				) : (
					<div className="screen-line-top screen-line-bottom flex justify-center py-12">
						<p className="type-2 font-mono">
							New posts will appear here once published.
						</p>
					</div>
				)}

				<div className="flex justify-center py-4">
					<Button
						className="gap-2 pr-2.5 pl-3"
						variant="eink"
						size="sm"
						nativeButton={false}
						render={<Link href="/blog" />}
					>
						All posts
						<ArrowRightIcon strokeWidth={1.75} />
					</Button>
				</div>
			</PanelContent>

			<HandwrittenNote className="bottom-10 left-full ml-4 hidden w-25 flex-col items-start lg:flex">
				<HandwrittenArrow className="size-7 -translate-x-3 -scale-x-100 rotate-174" />
				<span className="-rotate-6">notes to self</span>
			</HandwrittenNote>
		</Panel>
	);
}

export { FeaturedBlogList };
