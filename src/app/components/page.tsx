import { WrenchIcon } from "lucide-react";

export default function Page() {
	return (
		<div className="mx-auto flex h-[60svh] flex-col items-center justify-center gap-1 border-x border-line screen-line-bottom md:max-w-3xl">
			<WrenchIcon className="mb-2 size-12 stroke-1 text-muted-foreground" />
			<h1 className="type-5">Coming Soon</h1>
			<p className="font-normal text-muted-foreground type-2">
				Exciting things are in the works. Check back soon.
			</p>
		</div>
	);
}
