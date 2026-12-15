import { ProjectsGrid, ProjectsList } from "@/components/features/projects";
import { PageHeader } from "@/components/layout/page";
import { PanelDivider } from "@/components/layout/panel";
import { PROJECTS } from "@/data/projects";

export default function Page() {
	return (
		<div>
			<PageHeader
				eyebrow="Projects"
				title="Things I made because I couldn't stop thinking about them."
			/>
			<PanelDivider />
			<ProjectsGrid>
				<ProjectsList projects={PROJECTS} />
			</ProjectsGrid>
		</div>
	);
}
