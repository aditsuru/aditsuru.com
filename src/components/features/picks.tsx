"use client";

import type { LucideIcon } from "lucide-react";
import { type ReactNode, useId } from "react";
import { Panel, PanelContent, PanelTitleSup } from "@/components/layout/panel";
import { picks } from "@/data/picks";
import { cn } from "@/lib/utils";

function Picks() {
	return (
		<Panel>
			<PanelContent className="p-0">
				{picks.map((collection, collectionIndex) => (
					<PicksCollection
						title={collection.title}
						Icon={collection.icon}
						count={collection.items.length}
						key={collection.title}
						className="[[data-slot=picks-collection]+&]:screen-line-top-none"
					>
						{collection.items.map((entry, index) => (
							<PicksItem
								key={entry.imdbId ?? entry.imageSrc}
								title={entry.title}
								imageSrc={entry.imageSrc}
								loading={collectionIndex === 0 && index <= 5 ? "eager" : "lazy"}
								fetchPriority={
									collectionIndex === 0 && index <= 5 ? "high" : "auto"
								}
								href={
									entry.imdbId
										? `https://www.imdb.com/title/${entry.imdbId}/`
										: undefined
								}
							/>
						))}
					</PicksCollection>
				))}
			</PanelContent>
		</Panel>
	);
}

type PicksCollectionProps = {
	title: string;
	Icon?: LucideIcon;
	count: number;
	children: ReactNode;
	className?: string;
};

type PicksItemProps = {
	title: string;
	imageSrc: string;
	imageAlt?: string;
	href?: string;
	loading: "eager" | "lazy";
	fetchPriority: "high" | "low" | "auto";
	className?: string;
};

function PicksCollection({
	title,
	Icon,
	count,
	children,
	className,
}: PicksCollectionProps) {
	const headingId = useId();

	return (
		<section
			className={cn("screen-line-bottom screen-line-top", className)}
			data-slot="picks-collection"
			aria-labelledby={headingId}
		>
			{/* Heading */}
			<div className="flex px-4 py-2">
				<h2 className="flex items-center gap-2 type-4" id={headingId}>
					{Icon && (
						<span className="shrink-0">{<Icon className="size-4.5" />}</span>
					)}
					<span>{title}</span>
				</h2>
				<PanelTitleSup className="top-[-0.175em] text-xs font-semibold">
					({count})
				</PanelTitleSup>
			</div>

			{/* Grid */}
			<div className="relative -mx-px py-4 screen-line-bottom screen-line-top">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-2 gap-4 lg:grid-cols-3"
				>
					<div className="border-r border-line" />
					<div className="border-l border-line lg:border-r" />
					<div className="hidden border-l border-line lg:block" />
				</div>

				<ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">{children}</ul>
			</div>
		</section>
	);
}

function PicksItem({
	title,
	imageSrc,
	imageAlt,
	loading,
	fetchPriority,
	href,
	className,
}: PicksItemProps) {
	const card = (
		<div
			className="group relative aspect-2/3 w-full overflow-hidden rounded-xl"
			data-slot="picks-item"
		>
			<img
				src={imageSrc}
				alt={imageAlt ?? title}
				loading={loading}
				fetchPriority={fetchPriority}
				className="pointer-events-none h-full w-full rounded-[inherit] object-cover object-center transition-transform duration-300 ease-out select-none outline-subtle group-hover:scale-105 motion-reduce:transition-none"
				draggable={false}
			/>

			{/* Bottom gradient & slide-up title */}
			<div
				className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-linear-to-t from-black/85 via-black/40 to-transparent p-3 pt-16 opacity-0 transition-opacity duration-300 ease-out group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
				aria-hidden
			>
				<span className="translate-y-3 text-sm font-semibold tracking-tight text-white transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
					{title}
				</span>
			</div>
		</div>
	);

	return (
		<li
			className={cn(
				"max-lg:nth-[2n+1]:screen-line-bottom max-lg:nth-[2n+1]:screen-line-top",
				"lg:nth-[3n+1]:screen-line-bottom lg:nth-[3n+1]:screen-line-top",
				"p-2",
				className
			)}
		>
			{href ? (
				<a
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					className="group block cursor-default rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border"
				>
					{card}
					<span className="sr-only"> on IMDb</span>
				</a>
			) : (
				<div className="group rounded-xl outline-none">{card}</div>
			)}
		</li>
	);
}

export type { PicksCollectionProps, PicksItemProps };
export { Picks, PicksCollection, PicksItem };
