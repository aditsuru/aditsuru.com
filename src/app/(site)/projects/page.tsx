import { ProjectList, ProjectsGrid } from "@/components/features/projects";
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
				<ProjectList projects={PROJECTS} loading="eager" />
			</ProjectsGrid>
		</div>
	);
}
