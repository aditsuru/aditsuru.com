import { Suspense } from "react";
import { Panel, PanelContent } from "@/components/layout/panel";
import {
	HandwrittenArrow,
	HandwrittenNote,
} from "@/components/primitive/handwritten-note";
import { VinylPlayer } from "@/components/vinyl-player";
import { track } from "@/data/vinyl-lyrics";
import { getCurrentSeason } from "@/lib/get-active-season";

async function VinylLyricsBase() {
	const { id } = await getCurrentSeason();

	const activeTrack =
		track[id] && id !== "summer" && id !== "winter" ? track[id] : track.default;

	return <VinylPlayer {...activeTrack} />;
}

function VinylLyricsSkeleton() {
	return (
		<div className="animate-shimmer via-foreground/10 h-50 bg-linear-to-r from-transparent to-transparent" />
	);
}

function VinylLyrics() {
	return (
		<Panel className="relative">
			<PanelContent className="overflow-x-clip py-4">
				<Suspense fallback={<VinylLyricsSkeleton />}>
					<VinylLyricsBase />
				</Suspense>
			</PanelContent>

			<HandwrittenNote className="-bottom-7 left-full ml-4 hidden w-20 flex-col items-start lg:flex">
				<HandwrittenArrow className="size-7 -translate-x-3 -scale-x-100 rotate-174" />
				<span className="-rotate-6">music is life</span>
			</HandwrittenNote>
		</Panel>
	);
}

export { VinylLyrics };
