import { mergeProps, useRender } from "@base-ui/react";
import { cn } from "@/lib/utils";

function Panel({ className, ...props }: React.ComponentProps<"section">) {
	return (
		<section
			className={cn("screen-line-top screen-line-bottom", className)}
			{...props}
		/>
	);
}

function PanelHeader({ className, ...props }: React.ComponentProps<"header">) {
	return (
		<header
			data-slot="panel-header"
			className={cn("screen-line-bottom group/panel-header px-4", className)}
			{...props}
		/>
	);
}

function PanelTitle({
	className,
	render,
	...props
}: useRender.ComponentProps<"h2">) {
	return useRender({
		defaultTagName: "h2",
		render,
		props: mergeProps<"h2">(
			{
				className: cn("type-6", className),
			},
			props
		),
		state: {
			slot: "panel-title",
		},
	});
}

function PanelTitleSup({ className, ...props }: React.ComponentProps<"sup">) {
	return (
		<sup
			className={cn(
				"text-muted-foreground top-[-0.75em] ml-1 text-sm font-medium tracking-normal",
				className
			)}
			{...props}
		/>
	);
}

function PanelContent({
	className,
	...props
}: React.ComponentProps<"section">) {
	return <section className={cn("p-2 px-4", className)} {...props} />;
}

function PanelStripeDivider({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div aria-hidden className={cn("stripe-divider", className)} {...props} />
	);
}

function PanelDivider({ className, ...props }: React.ComponentProps<"div">) {
	return <div aria-hidden className={cn("h-8 w-full", className)} {...props} />;
}

export {
	Panel,
	PanelContent,
	PanelDivider,
	PanelHeader,
	PanelStripeDivider,
	PanelTitle,
	PanelTitleSup,
};
