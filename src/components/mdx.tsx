import type { MDXComponents } from "mdx/types";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeExternalLinks from "rehype-external-links";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { Callout } from "@/components/callout";
import { UTM_PARAMS } from "@/config/site";
import { rehypeAddQueryParams } from "@/lib/rehype-add-query-params";

const components = {
	Callout,
} satisfies MDXComponents;

export function MDX({ source }: { source: string }) {
	return (
		<MDXRemote
			source={source}
			components={components}
			options={{
				blockJS: false,
				mdxOptions: {
					remarkPlugins: [remarkGfm],
					rehypePlugins: [
						rehypeSlug,
						[
							rehypeExternalLinks,
							{ target: "_blank", rel: "nofollow noopener" },
						],
						[rehypeAddQueryParams, UTM_PARAMS],
					],
				},
			}}
		/>
	);
}
