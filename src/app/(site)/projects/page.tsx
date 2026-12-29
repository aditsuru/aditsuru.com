import type { Metadata } from "next";
import { ProjectList, ProjectsGrid } from "@/components/features/projects";
import { PageHeader } from "@/components/layout/page";
import { PanelDivider } from "@/components/layout/panel";
import { PERSON_ID } from "@/config/json-ld";
import { sharedOpenGraph } from "@/config/metadata";
import { PROJECTS } from "@/data/projects";
import { breadcrumbs, JsonLdScript } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/url";

const title = "Projects";
const description =
	"Web apps, brands, and experiments I've shipped—like Glimpse, a full-stack social platform, and StackClub, a custom-branded site animated with GSAP.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/projects" },
	openGraph: {
		...sharedOpenGraph,
		type: "website",
		url: "/projects",
	},
};

export default function Page() {
	return (
		<>
			<JsonLdScript
				data={{
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					name: "Projects",
					url: absoluteUrl("/projects"),
					mainEntity: {
						"@type": "ItemList",
						itemListElement: PROJECTS.map((p, i) => ({
							"@type": "ListItem",
							position: i + 1,
							item: {
								"@type": "CreativeWork",
								name: p.title,
								description: p.description,
								url: p.demoUrl,
								author: { "@id": PERSON_ID },
							},
						})),
					},
				}}
			/>
			<JsonLdScript
				data={breadcrumbs([{ name: "Projects", path: "/projects" }])}
			/>

			<PageHeader
				eyebrow="Projects"
				title="Things I made because I couldn't stop thinking about them."
			/>
			<PanelDivider />
			<h2 className="sr-only">All projects</h2>
			<ProjectsGrid>
				<ProjectList projects={PROJECTS} loading="eager" />
			</ProjectsGrid>
		</>
	);
}
