/** biome-ignore-all lint/suspicious/noArrayIndexKey: none */

import { format, parseISO } from "date-fns";
import Link from "next/link";
import { Suspense } from "react";
import { buildBlogUrl } from "@/components/features/blog/lib";
import { PostBadge } from "@/components/features/blog/post-badge";
import type { Doc } from "@/features/doc/types/document";
import { cn } from "@/lib/utils";

export type PostItemProps = Doc & {
	loading?: "lazy" | "eager";
	className?: string;
};

function PostItem({
	metadata,
	slug,
	loading = "lazy",
	className,
}: PostItemProps) {
	return (
		<li
			className={cn(
				"max-lg:nth-[2n]:screen-line-top max-lg:nth-[2n]:screen-line-bottom",
				"max-lg:last:screen-line-bottom-none!",
				"lg:nth-[2n+1]:screen-line-top lg:nth-[2n+1]:screen-line-bottom",
				"group/blog hover:bg-accent-muted p-2 transition-[background-color] ease-out",
				className
			)}
		>
			<img
				src={metadata.cover}
				alt=""
				width={1200}
				height={630}
				loading={loading}
				fetchPriority={loading === "eager" ? "high" : "auto"}
				className="outline-subtle aspect-1200/630 object-cover object-center grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] select-none group-hover/blog:grayscale-0 [@media(hover:none)]:grayscale-0"
			/>

			<div className="flex flex-col gap-1 p-2">
				<h3>
					<Link href={buildBlogUrl(slug)} className="type-4 pr-3 wrap-anywhere">
						{metadata.title}
					</Link>

					<Suspense>
						<PostBadge
							createdAt={metadata.createdAt}
							updatedAt={metadata.updatedAt}
						/>
					</Suspense>
				</h3>

				<dl>
					<dt className="sr-only">Published on</dt>
					<dd className="text-muted-foreground text-sm">
						<time dateTime={metadata.createdAt}>
							{format(parseISO(metadata.createdAt), "d MMM yyyy")}
						</time>
					</dd>
				</dl>
			</div>
		</li>
	);
}

export { PostItem };
