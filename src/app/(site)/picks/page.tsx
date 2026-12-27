import type { Metadata } from "next";
import { Picks } from "@/components/features/picks";
import { PageHeader } from "@/components/layout/page";
import { PanelDivider } from "@/components/layout/panel";
import { sharedOpenGraph } from "@/config/metadata";
import { breadcrumbs, JsonLdScript } from "@/lib/json-ld";

const title = "Picks";
const description =
	"My all-time favorite movies, animation, and video games—the stories, art direction, and interactive worlds that shaped my taste and keep inspiring me.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/picks" },
	openGraph: {
		...sharedOpenGraph,
		type: "website",
		url: "/picks",
	},
};

export default function Page() {
	return (
		<>
			<JsonLdScript data={breadcrumbs([{ name: "Picks", path: "/picks" }])} />

			<PageHeader eyebrow="Picks" title="A Few Personal Favorites." />
			<PanelDivider />
			<Picks />
		</>
	);
}
