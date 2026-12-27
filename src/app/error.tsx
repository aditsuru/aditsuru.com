"use client";

import { TriangleExclamationPoint } from "lucide-react";

export default function ErrorPage() {
	return (
		<div className="mx-auto flex h-[60svh] flex-col items-center justify-center gap-1 border-x border-line screen-line-bottom md:max-w-3xl">
			<TriangleExclamationPoint className="mb-2 size-12 text-muted-foreground" />
			<h1 className="type-3">Oops, that's our bad</h1>
			<p className="text-muted-foreground type-2">
				Something went wrong on our end. Please try again in a few moments.
			</p>
		</div>
	);
}
