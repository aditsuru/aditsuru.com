import { Suspense } from "react";
import { GreetingSkeleton } from "@/components/features/greeting/greeting-skeleton";
import { TimeOfDayGreeting } from "@/components/features/greeting/time-of-day-greeting";
import type { FestivalId } from "@/data/seasons";
import { getCurrentSeason } from "@/lib/season";
import { cn } from "@/lib/utils";

type FestivalGreeting = {
	lead: string;
	highlight: string;
	gradient: string;
};

const FESTIVAL_GREETINGS: Record<FestivalId, FestivalGreeting> = {
	holi: {
		lead: "Happy",
		highlight: "Holi",
		gradient:
			"from-[#f472b6] to-[#831843] dark:from-[#fbcfe8] dark:to-[#ec4899]",
	},
	diwali: {
		lead: "Happy",
		highlight: "Diwali",
		gradient:
			"from-[#ffb347] to-[#9b1c1c] dark:from-[#fde68a] dark:to-[#f97316]",
	},
	christmas: {
		lead: "Merry",
		highlight: "Christmas",
		gradient:
			"from-[#ff6b6b] to-[#7a0c1e] dark:from-[#ffb3b8] dark:to-[#e5384f]",
	},
	halloween: {
		lead: "Happy",
		highlight: "Halloween",
		gradient:
			"from-[#f68c41] to-[#1f2328] dark:from-[#e3d04f] dark:to-[#c46212]",
	},
};

async function GreetingContent({
	className,
	...props
}: React.ComponentProps<"h2">) {
	const season = await getCurrentSeason();

	if (season.kind !== "festival") {
		return <TimeOfDayGreeting className={className} {...props} />;
	}

	const festival = FESTIVAL_GREETINGS[season.id];

	return (
		<h2 className={className} {...props}>
			{festival.lead}{" "}
			<span
				className={cn(
					"bg-linear-to-r bg-clip-text text-transparent",
					festival.gradient
				)}
			>
				{festival.highlight}
			</span>
		</h2>
	);
}

export function Greeting(props: React.ComponentProps<"h2">) {
	return (
		<Suspense fallback={<GreetingSkeleton {...props} />}>
			<GreetingContent {...props} />
		</Suspense>
	);
}
