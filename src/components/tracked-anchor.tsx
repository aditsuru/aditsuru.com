/** biome-ignore-all lint/a11y/useKeyWithClickEvents: none */
/** biome-ignore-all lint/a11y/useValidAnchor: none */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: none */

"use client";

import type { ComponentProps } from "react";
import { type Events, track } from "@/lib/events";

type TrackedAnchorProps<Name extends keyof Events> = ComponentProps<"a"> & {
	event: Name;
	properties: Events[Name];
};

export function TrackedAnchor<Name extends keyof Events>({
	event,
	properties,
	onClick,
	...props
}: TrackedAnchorProps<Name>) {
	return (
		<a
			{...props}
			onClick={(e) => {
				track(event, properties);
				onClick?.(e);
			}}
		/>
	);
}
