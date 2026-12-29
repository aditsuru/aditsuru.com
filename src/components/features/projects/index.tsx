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
				"relative -mx-px py-4 screen-line-bottom screen-line-top",
				className
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 lg:grid-cols-2"
			>
				<div className="hidden border-r border-line lg:block" />
				<div className="hidden border-l border-line lg:block" />
			</div>

			<ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</ul>
		</div>
	);
}

export { Projects };
