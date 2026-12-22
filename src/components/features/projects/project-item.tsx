/** biome-ignore-all lint/suspicious/noArrayIndexKey: none */
import { InfinityIcon, LinkIcon } from "lucide-react";
import { Suspense } from "react";
import { formatDuration } from "@/components/features/experiences/experience-position-item";
import { Markdown } from "@/components/markdown";
import { Tag } from "@/components/primitive/tag";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { Separator } from "@/components/ui/separator";
import { UTM_PARAMS } from "@/config/site";
import { addQueryParams } from "@/lib/url";
import { cn } from "@/lib/utils";

export type ProjectItemProps = {
	id: string;
	featured?: boolean;
	title: string;
	description: string;
	demoUrl: string;
	skills: string[];
	start: string;
	end?: string;
	coverSrc: string;
	coverAlt: string;
	className?: string;
	loading?: "lazy" | "eager";
};

function ProjectItem({
	title,
	description,
	skills,
	demoUrl,
	start,
	end,
	className,
	coverSrc,
	coverAlt,
	loading = "lazy",
}: ProjectItemProps) {
	const isOngoing = !end;
	const duration = formatDuration(start, end);

	return (
		<li
			className={cn(
				"max-lg:nth-[2n]:screen-line-top max-lg:nth-[2n]:screen-line-bottom",
				"max-lg:last:screen-line-bottom-none!",
				"lg:nth-[2n+1]:screen-line-top lg:nth-[2n+1]:screen-line-bottom",
				"group/project hover:bg-accent-muted p-2 transition-[background-color] ease-out",
				className
			)}
		>
			<img
				src={coverSrc}
				alt={coverAlt}
				width={1200}
				height={630}
				loading={loading}
				fetchPriority={loading === "eager" ? "high" : "auto"}
				className="outline-subtle aspect-1200/630 object-cover object-center grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] select-none group-hover/project:grayscale-0 [@media(hover:none)]:grayscale-0"
			/>

			<div className="mt-2 flex flex-col gap-2 p-2">
				<h3 className="type-4 wrap-anywhere">
					<TrackedAnchor
						className="inline-flex items-center gap-1"
						href={addQueryParams(demoUrl, UTM_PARAMS)}
						target="_blank"
						rel="noopener"
						event="project_clicked"
						properties={{ project: title }}
					>
						{title}
						<LinkIcon className="text-muted-foreground size-3.5 translate-y-[0.5px] lg:hidden" />
					</TrackedAnchor>
				</h3>

				<dl className="text-muted-foreground flex items-center gap-2 text-sm">
					<div>
						<dt className="sr-only">Development Period</dt>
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
				<div className="typeset typeset-description [&_li]:ps-0.5 [&_ul]:ps-3.5">
					<Markdown>{description}</Markdown>
				</div>

				{Array.isArray(skills) && skills.length > 0 && (
					<ul className="flex flex-wrap gap-1.5 pt-2">
						{skills.map((skill, index) => (
							<li key={index} className="flex">
								<Tag>{skill}</Tag>
							</li>
						))}
					</ul>
				)}
			</div>
		</li>
	);
}

export { ProjectItem };
