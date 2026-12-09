import { BrandContextMenu } from "@/components/brand-context-menu";
import { CommandMenu } from "@/components/command-menu";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/primitive/theme-toggle";
import { Separator } from "@/components/ui/separator";

function NavDivider() {
	return (
		<Separator
			orientation="vertical"
			className="data-vertical:h-4 data-vertical:self-center max-sm:hidden"
		/>
	);
}

function Navbar() {
	return (
		<header className="bg-background screen-line-bottom sticky top-0 z-50 max-w-screen overflow-x-clip px-2">
			<div className="screen-line-bottom h-2 w-full" aria-hidden="true" />

			<div className="border-line mx-auto flex h-12 items-center justify-between border-x px-5 md:max-w-3xl">
				<BrandContextMenu />
				<div className="flex items-center gap-2.5">
					<NavLinks />
					<NavDivider />
					<CommandMenu />
					<NavDivider />
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}

export { Navbar };
