import { cn } from "@/lib/utils";

function BlogGrid({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"screen-line-top screen-line-bottom relative -mx-px py-4",
				className
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 lg:grid-cols-2"
			>
				<div className="border-line hidden border-r lg:block" />
				<div className="border-line hidden border-l lg:block" />
			</div>

			<ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</ul>
		</div>
	);
}

export { BlogGrid };
