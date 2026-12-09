import { Contributions } from "@/components/features/contributions";
import { FeaturedTrack } from "@/components/features/featured-track";
import { Greeting } from "@/components/features/greeting";
import { Hero } from "@/components/features/hero";
import { SocialLinks } from "@/components/features/social-links";
import { Stack } from "@/components/features/stack";
import {
	Panel,
	PanelContent,
	PanelStripeDivider,
	PanelTitle,
} from "@/components/layout/panel";

export default function Page() {
	return (
		<div>
			<Hero />
			<PanelStripeDivider />
			<Contributions />
			<PanelStripeDivider />
			<Panel>
				<PanelTitle render={<Greeting />} />
				<PanelContent>
					I'm Adi — a self-taught full-stack developer and design engineer,
					comfortable working across the whole stack, from interface to
					database.
				</PanelContent>
			</Panel>
			<SocialLinks />
			<PanelStripeDivider />
			<FeaturedTrack />
			<PanelStripeDivider />
			<Stack />
		</div>
	);
}
