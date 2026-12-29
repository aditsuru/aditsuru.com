import { Suspense } from "react";
import { Panel, PanelContent } from "@/components/layout/panel";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { VinylPlayer } from "@/components/vinyl-player";
import { SEASONAL_TRACKS } from "@/data/seasonal-tracks";
import { cdnUrl } from "@/lib/cdn";
import { getCurrentSeason } from "@/lib/season";

async function FeaturedTrackContent() {
	const season = await getCurrentSeason();

	const activeTrack =
		season.kind === "festival"
			? (SEASONAL_TRACKS[season.id] ?? SEASONAL_TRACKS.default)
			: SEASONAL_TRACKS.default;

	return (
		<VinylPlayer
			{...activeTrack}
			vinylSrc={cdnUrl("/media/vinyl-record-v2.webp")}
		/>
	);
}

function FeaturedTrackSkeleton() {
	return (
		<div className="h-50 animate-shimmer bg-linear-to-r from-transparent via-foreground/10 to-transparent motion-reduce:animate-none" />
	);
}

function FeaturedTrack() {
	return (
		<Panel className="relative">
			<PanelContent className="overflow-x-clip py-4">
				<Suspense fallback={<FeaturedTrackSkeleton />}>
					<FeaturedTrackContent />
				</Suspense>
			</PanelContent>

			<HandwrittenNote className="-bottom-7 left-full ml-4 hidden w-20 flex-col items-start lg:flex">
				<HandwrittenArrow className="size-7 -translate-x-3 -scale-x-100 rotate-174" />
				<span className="-rotate-6">music is life</span>
			</HandwrittenNote>
		</Panel>
	);
}

export { FeaturedTrack };
