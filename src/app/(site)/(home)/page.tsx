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

export default function Page() {
	return (
		<div>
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
		</div>
	);
}
