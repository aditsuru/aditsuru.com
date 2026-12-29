"use client";

import { TriangleExclamationPoint } from "lucide-react";
import "@/styles/globals.css";

export default function GlobalError() {
	return (
		<html lang="en">
			<body>
				<div className="flex h-dvh w-full flex-col items-center justify-center gap-1">
					<TriangleExclamationPoint className="mb-2 size-12 text-muted-foreground" />
					<h1 className="type-3">Oops, that's our bad</h1>
					<p className="text-muted-foreground type-2">
						Something went wrong on our end. Please try again in a few moments.
					</p>
				</div>
			</body>
		</html>
	);
}
