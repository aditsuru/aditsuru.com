"use client";

import { useEffect, useState } from "react";
import { getPostBadge } from "./lib";

export function PostBadge({
	createdAt,
	updatedAt,
}: {
	createdAt: string;
	updatedAt?: string;
}) {
	const [badge, setBadge] = useState<ReturnType<typeof getPostBadge>>(null);

	useEffect(() => {
		setBadge(getPostBadge({ createdAt, updatedAt }, Date.now()));
	}, [createdAt, updatedAt]);

	if (!badge) return null;

	return (
		<span className="bg-info pointer-events-none -ml-1.5 inline-block size-1.5 -translate-y-0.5 rounded-full">
			<span className="sr-only">{` (${badge})`}</span>
		</span>
	);
}
