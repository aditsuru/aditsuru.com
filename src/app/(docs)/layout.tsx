export default function DocsLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<div className="border-line mx-auto h-12 border-x md:max-w-3xl" />
			{children}
		</>
	);
}
