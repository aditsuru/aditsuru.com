import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export function Callout({
	title,
	icon,
	className,
	children,
	...props
}: React.ComponentProps<typeof Alert> & {
	icon?: React.ReactNode;
}) {
	return (
		<Alert
			role="note"
			className={cn(
				"not-typeset bg-surface text-surface-foreground inset-ring-border/64 mt-3 rounded-none border-none inset-ring-1",
				className
			)}
			{...props}
		>
			{icon}
			{title && (
				<AlertTitle className="[&_a]:link-underline">{title}</AlertTitle>
			)}
			<AlertDescription className="text-surface-foreground/80 [&_a]:link-underline [&_strong]:font-medium">
				{children}
			</AlertDescription>
		</Alert>
	);
}
