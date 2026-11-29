"use client";

import { useSyncExternalStore } from "react";

import { GreetingSkeleton } from "@/components/features/greeting/greeting-skeleton";

function getTimeOfDayGreeting(now: Date) {
	const hour = now.getHours();

	if (hour >= 5 && hour < 12) return "Good morning";
	if (hour >= 12 && hour < 18) return "Good afternoon";
	return "Good evening";
}

const subscribe = () => () => {};

function TimeOfDayGreeting(props: React.ComponentProps<"h2">) {
	const greeting = useSyncExternalStore(
		subscribe,
		() => getTimeOfDayGreeting(new Date()),
		() => null
	);

	if (greeting === null) return <GreetingSkeleton {...props} />;

	return <h2 {...props}>{greeting}</h2>;
}

export { TimeOfDayGreeting };
