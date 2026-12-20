import { getTableOfContents } from "fumadocs-core/content/toc";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// import type { BlogPosting as PageSchema, WithContext } from "schema-dts"

import { DocKeyboardShortcuts } from "@/components/doc/keyboard-shortcuts";
import {
	DocContainer,
	DocContentCol,
	DocGrid,
	DocLeftCol,
	DocRightCol,
} from "@/components/doc/layout";
import { LLMCopyButtonWithViewOptions } from "@/components/doc/page-actions";
import { DocPageRoot } from "@/components/doc/page-root";
import { DocShareMenu } from "@/components/doc/share-menu";
import { TOCInline } from "@/components/doc/toc-inline";
import { TOCMinimap } from "@/components/doc/toc-minimap";
import { MDX } from "@/components/mdx";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { FramedImage } from "@/features/doc/components/embed";
import {
	findNeighbour,
	getDocsByCategory,
} from "@/features/doc/data/documents";
import { getDocMarkdown } from "@/features/doc/data/markdown";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import {
	getAbsoluteUrl,
	getDocPath,
	getDocRawPath,
} from "@/features/doc/lib/url";
// import type { Doc } from "@/features/doc/types/document";
// import { JSON_LD_ID } from "@/config/json-ld"
// import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
// import { absoluteUrl } from "@/lib/url";

export const instant = false;

export async function generateStaticParams() {
	const docs = await getDocsByCategory(BLOG_CATEGORY);
	return docs.map((doc) => ({ slug: doc.slug }));
}

// function getPageJsonLd(doc: Doc): WithContext<PageSchema> {
// 	const postUrl = `/blog/${doc.slug}`;

// 	return {
// 		"@context": "https://schema.org",
// 		"@type": "BlogPosting",
// 		"@id": absoluteUrl(postUrl),
// 		headline: doc.metadata.title,
// 		description: doc.metadata.description,
// 		image:
// 			doc.metadata.image ||
// 			absoluteUrl(
// 				`/og/simple?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`
// 			),
// 		url: absoluteUrl(postUrl),
// 		datePublished: new Date(doc.metadata.createdAt).toISOString(),
// 		dateModified: new Date(doc.metadata.updatedAt).toISOString(),
// 		author: { "@id": JSON_LD_ID.person },
// 		mainEntityOfPage: absoluteUrl(postUrl),
// 		isPartOf: {
// 			"@type": "Blog",
// 			"@id": absoluteUrl("/blog"),
// 			name: "Blog",
// 			url: absoluteUrl("/blog"),
// 		},
// 	};
// }

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
	const slug = (await params).slug;
	const allDocs = await getDocsByCategory(BLOG_CATEGORY);
	const doc = allDocs.find((d) => d.slug === slug);

	if (!doc) {
		notFound();
	}

	const toc = getTableOfContents(doc.content);
	const markdown = await getDocMarkdown(BLOG_CATEGORY, slug);
	const rawUrl = getAbsoluteUrl(getDocRawPath(BLOG_CATEGORY, slug));

	const { previous, next } = findNeighbour(allDocs, slug);

	return (
		<>
			{/* <JsonLdScript data={getPageJsonLd(doc)} />

			<JsonLdScript
				data={jsonLdBreadcrumbList([
					{
						name: "Home",
						href: "/",
					},
					{
						name: "Blog",
						href: "/blog",
					},
					{
						name: doc.metadata.title,
						href: `/blog/${slug}`,
					},
				])}
			/> */}

			<DocKeyboardShortcuts
				previous={
					previous ? (getDocPath(BLOG_CATEGORY, previous.slug) as Route) : null
				}
				next={next ? (getDocPath(BLOG_CATEGORY, next.slug) as Route) : null}
			/>

			<DocPageRoot>
				<DocContainer>
					<div className="screen-line-bottom h-px" />

					<div className="flex items-center justify-between p-2 pl-4">
						<Button
							className="text-muted-foreground hover:text-foreground h-7 gap-2 border-none px-0 tracking-wider hover:no-underline"
							variant="link"
							size="sm"
							nativeButton={false}
							render={
								<Link href="/blog">
									<ArrowLeftIcon strokeWidth={1.75} />
									Blog
								</Link>
							}
						/>

						<div className="flex items-center gap-2">
							<LLMCopyButtonWithViewOptions
								markdown={markdown}
								rawUrl={rawUrl}
							/>

							<DocShareMenu
								title={doc.metadata.title}
								url={getDocPath(BLOG_CATEGORY, doc.slug)}
							/>

							{previous && (
								<Tooltip>
									<TooltipTrigger
										render={
											<Button
												className="size-7 border-none"
												variant="secondary"
												size="icon-sm"
												nativeButton={false}
												render={
													<Link
														href={getDocPath(BLOG_CATEGORY, previous.slug)}
														aria-label="Previous post"
													>
														<ArrowLeftIcon strokeWidth={1.75} />
													</Link>
												}
											/>
										}
									/>
									<TooltipContent className="pr-2 pl-3">
										<div className="flex items-center gap-3">
											Previous post
											<Kbd>
												<ArrowLeftIcon />
											</Kbd>
										</div>
									</TooltipContent>
								</Tooltip>
							)}

							{next && (
								<Tooltip>
									<TooltipTrigger
										render={
											<Button
												className="size-7 border-none"
												variant="secondary"
												size="icon-sm"
												nativeButton={false}
												render={
													<Link
														href={getDocPath(BLOG_CATEGORY, next.slug)}
														aria-label="Next post"
													>
														<ArrowRightIcon strokeWidth={1.75} />
													</Link>
												}
											/>
										}
									/>
									<TooltipContent className="pr-2 pl-3">
										<div className="flex items-center gap-3">
											Next post
											<Kbd>
												<ArrowRightIcon />
											</Kbd>
										</div>
									</TooltipContent>
								</Tooltip>
							)}
						</div>
					</div>

					<div className="screen-line-top screen-line-bottom py-px">
						<div className="h-4" />
					</div>

					<h1
						data-slot="doc-title"
						className="screen-line-bottom px-4 text-4xl font-medium tracking-tight text-balance"
					>
						{doc.metadata.title}
					</h1>
				</DocContainer>

				<DocGrid>
					<DocLeftCol />

					<DocContentCol>
						<div className="typeset max-w-none px-(--page-padding) pt-6 pb-8 [--page-padding:--spacing(6)]">
							<FramedImage
								alt="cover"
								src={doc.metadata.cover}
								loading="eager"
								fetchPriority="high"
							/>

							<p className="text-muted-foreground max-md:text-base md:text-center">
								{doc.metadata.description}
							</p>

							<div className="mt-4 lg:hidden">
								<TOCInline items={toc} />
							</div>

							<div className="mt-8">
								<MDX source={doc.content} />
							</div>
						</div>

						<div className="screen-line-top screen-line-bottom h-4" />
					</DocContentCol>

					<DocRightCol>
						<div className="sticky top-1/2 translate-x-2 -translate-y-1/2 opacity-0 in-data-doc-cols-ready:opacity-100">
							<TOCMinimap items={toc} />
						</div>
					</DocRightCol>
				</DocGrid>
			</DocPageRoot>
		</>
	);
}
