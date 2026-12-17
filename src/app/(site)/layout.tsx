export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex flex-1 flex-col px-2">
			<div className="border-line mx-auto flex w-full flex-1 flex-col border-x md:max-w-3xl">
				{children}
			</div>
		</div>
	);
}
