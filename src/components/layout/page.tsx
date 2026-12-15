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
		<header className={cn("screen-line-bottom px-4", className)} {...props}>
			<div className="screen-line-bottom flex h-20 items-end justify-start py-1">
				<p className="type-2 text-muted-foreground">{eyebrow}</p>
			</div>
			<h1 className="type-7">{title}</h1>
		</header>
	);
}

export { PageHeader };
