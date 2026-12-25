import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import {
	ProjectItem,
	type ProjectItemProps,
} from "@/components/features/projects/project-item";
import {
	Panel,
	PanelContent,
	PanelHeader,
	PanelTitle,
	PanelTitleSup,
} from "@/components/layout/panel";
import { PanelTitleCopy } from "@/components/layout/panel-title-copy";
// import { ChevronDownIcon } from "@/components/primitive/animated-icons/chevron-down-icon";
// import {
// 	Collapsible,
// 	CollapsibleContent,
// 	CollapsibleTrigger,
// } from "@/components/primitive/collapsible";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const MAX = 2;

const ID = "featured";

const FEATURED_PROJECTS = PROJECTS.filter((item) => item.featured);

function Projects() {
	return (
		<Panel id={ID}>
			<PanelHeader className="screen-line-bottom-none">
				<PanelTitle>
					Projects
					<PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
					<PanelTitleCopy id={ID} />
				</PanelTitle>
			</PanelHeader>
			<PanelContent className="relative p-0">
				<ProjectsGrid>
					<ProjectList projects={FEATURED_PROJECTS.slice(0, MAX)} />
				</ProjectsGrid>

				{/* {FEATURED_PROJECTS.length > MAX && (
					<Collapsible className="group/collapsible screen-line-bottom">
						<CollapsibleContent
							render={
								<ProjectsGrid className="screen-line-top-none [&_li:first-child]:screen-line-top-none pt-0">
									<ProjectList projects={FEATURED_PROJECTS.slice(MAX)} />
								</ProjectsGrid>
							}
						/>

						<div className="-mt-px flex items-center justify-center py-4">
							<CollapsibleTrigger
								render={
									<Button
										className="gap-2 pr-2.5 pl-3"
										variant="eink"
										size="sm"
									>
										<span className="hidden group-data-closed/collapsible:block">
											Show more
										</span>

										<span className="hidden group-data-open/collapsible:block">
											Show less
										</span>

										<ChevronDownIcon className="group-data-open/collapsible:rotate-180" />
									</Button>
								}
							/>
						</div>
					</Collapsible>
				)} */}

				<div className="flex justify-center py-4">
					<Button
						className="gap-2 pr-2.5 pl-3"
						variant="eink"
						size="sm"
						nativeButton={false}
						render={<Link href="/projects" />}
					>
						All projects
						<ArrowRightIcon strokeWidth={1.75} />
					</Button>
				</div>

				<HandwrittenNote className="-top-2 right-full mr-4 hidden w-25 flex-col items-end lg:flex">
					<span className="-rotate-6">crafted by me</span>
					<HandwrittenArrow className="size-7 translate-x-3 -scale-x-100 -rotate-6" />
				</HandwrittenNote>
			</PanelContent>
		</Panel>
	);
}

export function ProjectList({
	projects,
	loading = "lazy",
}: {
	projects: ProjectItemProps[];
	loading?: "lazy" | "eager";
}) {
	return (
		<>
			{projects.map((project, index) => (
				<ProjectItem
					key={project.id}
					{...project}
					loading={
						loading === "eager" ? (index <= 3 ? "eager" : "lazy") : "lazy"
					}
				/>
			))}
		</>
	);
}

export function ProjectsGrid({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"screen-line-top screen-line-bottom relative -mx-px py-4",
				className
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 lg:grid-cols-2"
			>
				<div className="border-line hidden border-r lg:block" />
				<div className="border-line hidden border-l lg:block" />
			</div>

			<ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</ul>
		</div>
	);
}

export { Projects };
