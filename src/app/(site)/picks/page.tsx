import { Picks } from "@/components/features/picks";
import { PageHeader } from "@/components/layout/page";
import { PanelDivider } from "@/components/layout/panel";

export default function Page() {
	return (
		<div>
			<PageHeader
				eyebrow="Picks"
				title="Things I'd recommend without being asked."
			/>
			<PanelDivider />

			<Picks />
		</div>
	);
}
