import { cn } from "@/lib/utils";

type PageHeaderProps = {
	eyebrow: string;
	title: string;
};

function PageHeader({
	eyebrow,
	title,
	className,
	...props
}: PageHeaderProps & React.ComponentProps<"header">) {
	return (
		<header className={cn("px-4 screen-line-bottom", className)} {...props}>
			<div className="flex h-20 items-end justify-start py-1 screen-line-bottom">
				<p className="text-muted-foreground type-2">{eyebrow}</p>
			</div>
			<h1 className="type-7">{title}</h1>
		</header>
	);
}

export { PageHeader };
