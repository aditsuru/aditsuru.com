"use client";

import { cn } from "cn";
import Link from "next/link";
import { useRef } from "react";
import { AditsuruMark } from "@/components/aditsuru-mark";
import { ThrowableMark } from "@/components/throwable-mark";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
	const boxRef = useRef<HTMLDivElement>(null);

	return (
		<div
			className="mx-auto flex h-[60svh] flex-col items-center justify-center gap-1 border-x border-line screen-line-bottom md:max-w-3xl"
			ref={boxRef}
		>
			<ThrowableMark box={boxRef}>
				<AditsuruMark className="size-12 text-muted-foreground" />
			</ThrowableMark>

			<h1 className="type-3">404 - Not Found</h1>
			<p className="text-muted-foreground type-2">
				The page you're looking for doesn't exist.
			</p>
			<Link
				href="/"
				className={cn(buttonVariants({ variant: "eink" }), "mt-3")}
			>
				Back to home
			</Link>
		</div>
	);
}
