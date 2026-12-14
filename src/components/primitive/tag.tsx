import type React from "react";

import { cn } from "@/lib/utils";

function Tag({ className, ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="tag"
			className={cn(
				"text-muted-foreground bg-background border-foreground/20 inline-flex items-center border px-1.5 py-0.5 font-mono text-xs",
				"[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
				className
			)}
			{...props}
		/>
	);
}

export { Tag };
