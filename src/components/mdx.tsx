import { remarkHeading } from "fumadocs-core/mdx-plugins/remark-heading";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypeExternalLinks from "rehype-external-links";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { Callout } from "@/components/callout";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	Tabs,
	TabsContent,
	TabsIndicator,
	TabsList,
	TabsTrigger,
} from "@/components/ui/tabs";
import { UTM_PARAMS } from "@/config/site";
import {
	FramedImage,
	IframeEmbed,
	YouTubeEmbed,
} from "@/features/doc/components/embed";
import { Heading } from "@/features/doc/components/heading";
import { MdxCodeBlock } from "@/features/doc/components/mdx-code-block";
import { rehypeAddQueryParams } from "@/lib/rehype-add-query-params";
import { rehypeCodeMeta } from "@/lib/rehype-code-meta";
import { cn } from "@/lib/utils";

const components: MDXRemoteProps["components"] = {
	h1: (props: React.ComponentProps<"h1">) => <Heading as="h1" {...props} />,
	h2: (props: React.ComponentProps<"h2">) => <Heading as="h2" {...props} />,
	h3: (props: React.ComponentProps<"h3">) => <Heading as="h3" {...props} />,
	h4: (props: React.ComponentProps<"h4">) => <Heading as="h4" {...props} />,
	h5: (props: React.ComponentProps<"h5">) => <Heading as="h5" {...props} />,
	h6: (props: React.ComponentProps<"h6">) => <Heading as="h6" {...props} />,
	table: Table,
	thead: TableHeader,
	tbody: TableBody,
	tr: TableRow,
	th: TableHead,
	td: TableCell,
	Callout,
	Steps: ({ className, ...props }: React.ComponentProps<"div">) => (
		<div
			className={cn(
				"relative mt-8 [counter-reset:step] md:ml-3.5 md:pl-7",
				"before:pointer-events-none before:absolute before:top-0 before:left-0 before:hidden before:h-full before:w-px before:-translate-x-1/2 before:bg-surface before:md:flex",

				className
			)}
			{...props}
		/>
	),
	Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
		<h3
			className={cn(
				"step relative mt-8 flex items-start gap-2.5 text-base font-medium [counter-increment:step] first:mt-0 md:block",
				// Badge base + counter value
				"before:inline-flex before:size-7 before:shrink-0 before:items-center before:justify-center before:content-[counter(step)]",
				// Stylish badge look (ring creates a clean cutout over the vertical line)
				"before:rounded-full before:bg-surface before:font-mono before:text-sm before:font-medium before:text-surface-foreground before:tabular-nums",
				// Snap onto the vertical rail on md+
				"before:-translate-y-0.75 md:before:absolute md:before:top-0 md:before:-left-7 md:before:-translate-x-1/2",
				className
			)}
			{...props}
		/>
	),
	Tabs,
	TabsList,
	TabsIndicator,
	TabsTrigger,
	TabsContent,
	TabsListInstallType: () => (
		<TabsList>
			<TabsTrigger value="cli">Command</TabsTrigger>
			<TabsTrigger value="prompt">Prompt</TabsTrigger>
			<TabsTrigger value="manual">Manual</TabsTrigger>
			<TabsIndicator />
		</TabsList>
	),
	YouTubeEmbed,
	IframeEmbed,
	FramedImage,
	Spacer: ({ size = "2rem" }: { size?: string }) => (
		<div style={{ height: size }} aria-hidden="true" />
	),
	pre: MdxCodeBlock,
};

const options: MDXRemoteProps["options"] = {
	mdxOptions: {
		remarkPlugins: [remarkGfm, remarkMath, remarkHeading],
		rehypePlugins: [
			[rehypeExternalLinks, { target: "_blank", rel: "nofollow noopener" }],
			rehypeSlug,
			[rehypeAddQueryParams, UTM_PARAMS],
			rehypeKatex,
			rehypeCodeMeta,
		],
	},
};

export function MDX({ source }: { source: string }) {
	return (
		<MDXRemote source={source} components={components} options={options} />
	);
}
