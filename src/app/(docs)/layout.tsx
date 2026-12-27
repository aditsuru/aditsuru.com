export default function DocsLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="px-2">
			<div className="mx-auto h-12 border-x border-line md:max-w-3xl" />
			{children}
		</div>
	);
}
