/** biome-ignore-all lint/suspicious/noArrayIndexKey: none */
import { BriefcaseBusinessIcon, InfinityIcon } from "lucide-react";
import { Suspense } from "react";
import { Markdown } from "@/components/markdown";
import {
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/primitive/collapsible";
import {
	Collapsible,
	CollapsibleChevronsUpDownIcon,
} from "@/components/primitive/collapsible-animated";
import { IconTile } from "@/components/primitive/icon-tile";
import { Tag } from "@/components/primitive/tag";
import { Separator } from "@/components/ui/separator";
import { formatPeriodDuration } from "@/lib/period-duration";
import { cn } from "@/lib/utils";
import type { ExperiencePosition } from "./experience-types";

export function ExperiencePositionItem({
	position,
}: {
	position: ExperiencePosition;
}) {
	const { start, end } = position.employmentPeriod;
	const isOngoing = !end;
	const duration = formatPeriodDuration(start, end);

	return (
		<Collapsible
			className="group/experience-position relative"
			defaultOpen={position.isExpanded}
			disabled={!position.description}
		>
			<div className="pointer-events-none absolute bottom-0 left-3 hidden size-4 bg-background group-last/experience-position:flex">
				<span className="size-full -translate-y-2.25 border-b border-l" />
			</div>

			<CollapsibleTrigger
				className={cn(
					"group block w-full text-left",
					"relative before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-7 before:-z-1 before:transition-[background-color] before:ease-out hover:before:bg-accent-muted",
					"outline-none focus-visible:before:inset-ring-2 focus-visible:before:inset-ring-ring/50",
					"data-disabled:before:content-none"
				)}
			>
				<div className="relative z-1 mb-1 flex items-start gap-3 text-base">
					<IconTile>{position.icon ?? <BriefcaseBusinessIcon />}</IconTile>

					<h4 className="flex-1 font-medium text-balance">{position.title}</h4>

					<div className="shrink-0 text-muted-foreground group-data-disabled:hidden [&_svg]:h-lh [&_svg]:w-4">
						<CollapsibleChevronsUpDownIcon duration={0.15} />
					</div>
				</div>

				{/* Separators are aria-hidden: a dl may only expose dt/dd groups, and these dividers are decorative. */}
				<dl className="flex items-center gap-2 pl-9 text-sm text-muted-foreground">
					{position.employmentType && (
						<>
							<div>
								<dt className="sr-only">Employment Type</dt>
								<dd>{position.employmentType}</dd>
							</div>
							<Separator
								className="data-vertical:h-4 data-vertical:self-center"
								orientation="vertical"
								aria-hidden
							/>
						</>
					)}

					<div>
						<dt className="sr-only">Employment Period</dt>
						<dd className="flex items-center gap-0.5 tabular-nums">
							<span>{start}</span>
							<span className="font-mono">—</span>
							{isOngoing ? (
								<InfinityIcon
									className="size-4.5 translate-y-[0.5px]"
									aria-label="Present"
									strokeWidth={1.5}
								/>
							) : (
								<span>{end}</span>
							)}
						</dd>
					</div>

					<Suspense>
						{duration.then((value) =>
							value ? (
								<>
									<Separator
										className="data-vertical:h-4 data-vertical:self-center"
										orientation="vertical"
										aria-hidden
									/>
									<div>
										<dt className="sr-only">Duration</dt>
										<dd className="tabular-nums">{value}</dd>
									</div>
								</>
							) : null
						)}
					</Suspense>
				</dl>
			</CollapsibleTrigger>

			<CollapsibleContent className="overflow-hidden">
				{position.description && (
					<div className="typeset typeset-description pt-3 pb-1 pl-9">
						<Markdown>{position.description}</Markdown>
					</div>
				)}
			</CollapsibleContent>

			{Array.isArray(position.skills) && position.skills.length > 0 && (
				<ul className="flex flex-wrap gap-1.5 pt-3 pl-9">
					{position.skills.map((skill, index) => (
						<li key={index} className="flex">
							<Tag>{skill}</Tag>
						</li>
					))}
				</ul>
			)}
		</Collapsible>
	);
}
