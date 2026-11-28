import { Contributions } from "@/components/features/contributions";
import { Hero } from "@/components/features/hero";
import { SocialLinks } from "@/components/features/social-links";
import { VinylLyrics } from "@/components/features/vinyl-lyrics";
import { Greeter } from "@/components/greeter";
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
				<PanelTitle render={<Greeter />} />
				<PanelContent>
					I'm Adi — a self-taught full-stack developer and design engineer,
					comfortable working across the whole stack, from interface to
					database.
				</PanelContent>
			</Panel>
			<SocialLinks />
			<PanelStripeDivider />
			<VinylLyrics />
		</div>
	);
}
