"use client";

import { LinkIcon } from "lucide-react";
import { CopyButton } from "@/components/primitive/copy-button";
import { cn } from "@/lib/utils";

export function PanelTitleCopy({
	id,
	className,
	...props
}: Omit<React.ComponentProps<typeof CopyButton>, "id" | "text"> & {
	id: string;
}) {
	return (
		<CopyButton
			className={cn(
				"text-muted-foreground absolute top-1 ml-1 size-7 shrink-0 border-none opacity-0 transition-opacity group-hover/panel-header:opacity-100 group-has-focus-visible/panel-header:opacity-100",
				className
			)}
			variant="ghost"
			text={() => createHeadingUrl(id || "")}
			idleIcon={<LinkIcon />}
			aria-label="Copy link to section"
			{...props}
		/>
	);
}

export function createHeadingUrl(id: string) {
	if (typeof window === "undefined") {
		return `#${id}`;
	}

	const url = new URL(window.location.href);

	url.hash = id;

	return url.toString();
}
