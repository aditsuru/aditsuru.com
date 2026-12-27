import { cn } from "@/lib/utils";

function BlogGrid({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"relative -mx-px py-4 screen-line-bottom screen-line-top",
				className
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 lg:grid-cols-2"
			>
				<div className="hidden border-r border-line lg:block" />
				<div className="hidden border-l border-line lg:block" />
			</div>

			<ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</ul>
		</div>
	);
}

export { BlogGrid };
