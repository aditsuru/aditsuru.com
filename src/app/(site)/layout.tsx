export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<main className="flex flex-1 flex-col overflow-x-clip px-2">
			<div className="border-line mx-auto flex w-full flex-1 flex-col border-x md:max-w-3xl">
				{children}
			</div>
		</main>
	);
}
