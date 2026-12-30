import { getTableOfContents } from "fumadocs-core/content/toc";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDX } from "@/components/mdx";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { PERSON_ID } from "@/config/json-ld";
import { AUTHOR_NAME, SITE_URL, sharedOpenGraph } from "@/config/metadata";
import { FramedImage } from "@/features/doc/components/embed";
import { LLMCopyButtonWithViewOptions } from "@/features/doc/components/page/actions";
import { DocKeyboardShortcuts } from "@/features/doc/components/page/keyboard-shortcuts";
import {
	DocContainer,
	DocContentCol,
	DocGrid,
	DocLeftCol,
	DocRightCol,
} from "@/features/doc/components/page/layout";
import { DocMeta } from "@/features/doc/components/page/meta";
import { DocPageRoot } from "@/features/doc/components/page/root";
import { DocShareMenu } from "@/features/doc/components/page/share-menu";
import { TOCInline } from "@/features/doc/components/page/toc-inline";
import { TOCMinimap } from "@/features/doc/components/page/toc-minimap";
import {
	findNeighbour,
	getDocsByCategory,
} from "@/features/doc/data/documents";
import { BLOG_CATEGORY } from "@/features/doc/lib/constants";
import { getDocPath, getDocRawPath } from "@/features/doc/lib/url";
import { breadcrumbs, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/url";

export const instant = false;

export async function generateStaticParams() {
	const docs = await getDocsByCategory(BLOG_CATEGORY);
	return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
	params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
	const { slug } = await params;
	const docs = await getDocsByCategory(BLOG_CATEGORY);
	const doc = docs.find((d) => d.slug === slug);

	if (!doc) return {}; // the page itself calls notFound()

	const { title, description, cover, createdAt, updatedAt } = doc.metadata;
	const path = getDocPath(BLOG_CATEGORY, slug);

	return {
		title,
		description,
		authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
		alternates: { canonical: path },
		openGraph: {
			...sharedOpenGraph,
			type: "article",
			url: path,
			publishedTime: createdAt,
			modifiedTime: updatedAt ?? createdAt,
			authors: [AUTHOR_NAME],
			images: [{ url: cover, width: 1200, height: 630, alt: title }],
		},
	};
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
	const slug = (await params).slug;
	const allDocs = await getDocsByCategory(BLOG_CATEGORY);
	const doc = allDocs.find((d) => d.slug === slug);

	if (!doc) {
		notFound();
	}

	const toc = getTableOfContents(doc.content);
	const rawUrl = absoluteUrl(getDocRawPath(BLOG_CATEGORY, slug));

	const { previous, next } = findNeighbour(allDocs, slug);

	return (
		<>
			<JsonLdScript
				data={{
					"@context": "https://schema.org",
					"@type": "BlogPosting",
					headline: doc.metadata.title,
					description: doc.metadata.description,
					image: doc.metadata.cover,
					url: absoluteUrl(getDocPath(BLOG_CATEGORY, slug)),
					mainEntityOfPage: absoluteUrl(getDocPath(BLOG_CATEGORY, slug)),
					datePublished: doc.metadata.createdAt,
					dateModified: doc.metadata.updatedAt ?? doc.metadata.createdAt,
					author: {
						"@type": "Person",
						"@id": PERSON_ID,
						name: AUTHOR_NAME,
						url: SITE_URL,
					},
				}}
			/>
			<JsonLdScript
				data={breadcrumbs([
					{ name: "Blog", path: "/blog" },
					{ name: doc.metadata.title, path: getDocPath(BLOG_CATEGORY, slug) },
				])}
			/>

			<DocKeyboardShortcuts
				previous={
					previous ? (getDocPath(BLOG_CATEGORY, previous.slug) as Route) : null
				}
				next={next ? (getDocPath(BLOG_CATEGORY, next.slug) as Route) : null}
			/>

			<DocPageRoot>
				<DocContainer>
					<div className="h-px screen-line-bottom" />

					<div className="flex items-center justify-between p-2 pl-4">
						<Button
							className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-foreground hover:no-underline"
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
								markdownUrl={getDocRawPath(BLOG_CATEGORY, slug)}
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
												className="size-7"
												variant="eink"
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
												className="size-7"
												variant="eink"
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

					<div className="py-px screen-line-bottom screen-line-top">
						<div className="h-4" />
					</div>

					<h1
						data-slot="doc-title"
						className="px-4 text-4xl font-medium tracking-tight text-balance screen-line-bottom"
					>
						{doc.metadata.title}
					</h1>

					<DocMeta
						path={getDocPath(BLOG_CATEGORY, slug)}
						content={doc.content}
						createdAt={doc.metadata.createdAt}
						updatedAt={doc.metadata.updatedAt}
					/>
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

						<div className="h-4 screen-line-bottom screen-line-top" />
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
