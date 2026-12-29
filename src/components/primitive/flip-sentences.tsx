"use client";

import { useInView, usePageInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { TextFlip } from "@/components/ui/text-flip";

export const FlipSentences = ({
	children,
	...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
	children: string[];
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const isPageInView = usePageInView();
	const isInView = useInView(ref);
	const reducedMotion = useReducedMotion();

	return (
		<div ref={ref} {...props}>
			<TextFlip
				className="shimmer font-mono text-sm text-balance text-muted-foreground shimmer-once shimmer-duration-1500 not-dark:shimmer-color-foreground"
				interval={3}
				play={isPageInView && isInView && !reducedMotion}
			>
				{children}
			</TextFlip>
		</div>
	);
};
