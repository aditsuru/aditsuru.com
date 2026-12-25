"use client";

import Link from "next/link";
import { useRef } from "react";
import { AditsuruMark } from "@/components/aditsuru-mark";
import { ThrowableMark } from "@/components/throwable-mark";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	const boxRef = useRef<HTMLDivElement>(null);

	return (
		<div
			className="screen-line-bottom border-line mx-auto flex h-[60svh] flex-col items-center justify-center gap-1 border-x md:max-w-3xl"
			ref={boxRef}
		>
			<ThrowableMark box={boxRef}>
				<AditsuruMark className="text-muted-foreground size-12" />
			</ThrowableMark>

			<h2 className="type-3">404 - Not Found</h2>
			<p className="type-2 text-muted-foreground">
				The page you're looking for doesn't exist.
			</p>
			<Link href="/" className="mt-3">
				<Button variant="eink">Back to home</Button>
			</Link>
		</div>
	);
}
