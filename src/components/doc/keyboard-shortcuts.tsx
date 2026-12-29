"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useHotkeys } from "react-hotkeys-hook";

export function DocKeyboardShortcuts({
	previous,
	next,
}: {
	previous: Route | null;
	next: Route | null;
}) {
	const router = useRouter();

	const navigate = (event: KeyboardEvent, href: Route | null) => {
		const target = event.target as HTMLElement;
		if (
			event.defaultPrevented ||
			target.closest('pre, [data-slot="table-container"]')
		)
			return;
		if (href) router.push(href);
	};

	useHotkeys("ArrowRight", (event) => navigate(event, next));
	useHotkeys("ArrowLeft", (event) => navigate(event, previous));

	return null;
}
