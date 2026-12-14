/** biome-ignore-all lint/suspicious/noArrayIndexKey: none */
import { differenceInMonths, parse } from "date-fns";
import { BriefcaseBusinessIcon, InfinityIcon } from "lucide-react";
import { connection } from "next/server";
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
import { cn } from "@/lib/utils";
import type { ExperiencePosition } from "./experience-types";

export function ExperiencePositionItem({
	position,
}: {
	position: ExperiencePosition;
}) {
	const { start, end } = position.employmentPeriod;
	const isOngoing = !end;
	const duration = formatDuration(start, end);

	return (
		<Collapsible
			className="group/experience-position relative"
			defaultOpen={position.isExpanded}
			disabled={!position.description}
		>
			<div className="bg-background pointer-events-none absolute bottom-0 left-3 hidden size-4 group-last/experience-position:flex">
				<span className="size-full -translate-y-2.25 border-b border-l" />
			</div>

			<CollapsibleTrigger
				className={cn(
					"group block w-full text-left",
					"hover:before:bg-accent-muted relative before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-7 before:-z-1 before:transition-[background-color] before:ease-out",
					"focus-visible:before:inset-ring-ring/50 outline-none focus-visible:before:inset-ring-2",
					"data-disabled:before:content-none"
				)}
			>
				<div className="relative z-1 mb-1 flex items-start gap-3 text-base">
					<IconTile>{position.icon ?? <BriefcaseBusinessIcon />}</IconTile>

					<h4 className="flex-1 font-medium text-balance">{position.title}</h4>

					<div className="text-muted-foreground shrink-0 group-data-disabled:hidden [&_svg]:h-lh [&_svg]:w-4">
						<CollapsibleChevronsUpDownIcon duration={0.15} />
					</div>
				</div>

				{/* Separators are aria-hidden: a dl may only expose dt/dd groups, and these dividers are decorative. */}
				<dl className="text-muted-foreground flex items-center gap-2 pl-9 text-sm">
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

export async function formatDuration(
	start: string,
	end?: string
): Promise<string> {
	const startHasMonth = start.includes(".");
	const endHasMonth = end ? end.includes(".") : true;

	// Both year-only: granularity is years, no month arithmetic needed.
	if (!startHasMonth && end && !endHasMonth) {
		const years = parseInt(end, 10) - parseInt(start, 10);
		if (years <= 0) {
			return "";
		}
		return `${years}y`;
	}

	const startDate = parsePeriodDate(start, "first");
	let endDate: Date;

	if (end) {
		endDate = parsePeriodDate(end, "last");
	} else {
		await connection();
		endDate = new Date();
	}

	// +1 to count both the start and end months inclusively.
	const totalMonths = differenceInMonths(endDate, startDate) + 1;
	if (totalMonths <= 0) {
		return "";
	}

	if (totalMonths < 12) {
		return `${totalMonths}m`;
	}

	const years = Math.floor(totalMonths / 12);
	const months = totalMonths % 12;
	if (months === 0) {
		return `${years}y`;
	}
	return `${years}y ${months}m`;
}

function parsePeriodDate(str: string, fallbackMonth: "first" | "last"): Date {
	const normalized = str.includes(".")
		? str
		: `${fallbackMonth === "last" ? "12" : "01"}.${str}`;
	return parse(normalized, "MM.yyyy", new Date(0));
}
