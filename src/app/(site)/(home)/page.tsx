import { About } from "@/components/features/about";
import { Contributions } from "@/components/features/contributions";
import { FeaturedTrack } from "@/components/features/featured-track";
import { Hero } from "@/components/features/hero";
import { SocialLinks } from "@/components/features/social-links";
import { Stack } from "@/components/features/stack";
import { PanelStripeDivider } from "@/components/layout/panel";

export default function Page() {
	return (
		<div>
			<Hero />
			<PanelStripeDivider />
			<Contributions />
			<PanelStripeDivider />
			<About />
			<SocialLinks />
			<PanelStripeDivider />
			<FeaturedTrack />
			<PanelStripeDivider />
			<Stack />
		</div>
	);
}
