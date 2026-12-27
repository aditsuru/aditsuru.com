import type { Metadata } from "next";
import { About } from "@/components/features/about";
import { FeaturedBlogList } from "@/components/features/blog";
import { Contributions } from "@/components/features/contributions";
import { Experiences } from "@/components/features/experiences";
import { FeaturedTrack } from "@/components/features/featured-track";
import { Hero } from "@/components/features/hero";
import Insights from "@/components/features/insights";
import { Projects } from "@/components/features/projects";
import { Quote } from "@/components/features/quote";
import { SocialLinks } from "@/components/features/social-links";
import { Stack } from "@/components/features/stack";
import { PanelDivider, PanelStripeDivider } from "@/components/layout/panel";
import { PERSON_ID } from "@/config/json-ld";
import {
	SITE_DESCRIPTION,
	SITE_TITLE,
	SITE_URL,
	sharedOpenGraph,
} from "@/config/metadata";
import { JsonLdScript } from "@/lib/json-ld";

// Edit these two for home-specific wording
const title = SITE_TITLE;
const description = SITE_DESCRIPTION;

export const metadata: Metadata = {
	// "absolute" means no "| aditsuru" suffix
	title: { absolute: title },
	description,

	alternates: { canonical: "/" },

	openGraph: {
		...sharedOpenGraph,
		type: "website",
		url: "/",
		title,
		description,
	},
};

export default function Page() {
	return (
		<>
			<JsonLdScript
				data={{
					"@context": "https://schema.org",
					"@type": "ProfilePage",
					url: SITE_URL,
					mainEntity: { "@id": PERSON_ID },
				}}
			/>

			<Hero />
			<Contributions />
			<PanelStripeDivider />
			<About />
			<SocialLinks />
			<PanelStripeDivider />
			<FeaturedTrack />
			<PanelStripeDivider />
			<Projects />
			<PanelStripeDivider />
			<FeaturedBlogList />
			<PanelStripeDivider />
			<Stack />
			<PanelStripeDivider />
			<Experiences />
			<PanelStripeDivider />
			<Insights />
			<PanelStripeDivider className="screen-line-bottom" />
			<PanelDivider />
			<Quote />
			<PanelDivider className="screen-line-bottom" />
		</>
	);
}
