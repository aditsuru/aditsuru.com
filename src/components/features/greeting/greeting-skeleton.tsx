import { cn } from "@/lib/utils";

function GreetingSkeleton({ className, ...props }: React.ComponentProps<"h2">) {
	return (
		<h2
			className={cn(className, "relative overflow-hidden")}
			aria-hidden
			{...props}
		>
			{/* Invisible copy of the heading: reserves the real height, no matter the breakpoint. */}
			<span className={"invisible"}>Good Afternoon</span>

			<span className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-foreground/10 to-transparent motion-reduce:animate-none" />
		</h2>
	);
}

export { GreetingSkeleton };
