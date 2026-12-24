import { BrandContextMenu } from "@/components/brand-context-menu";
import { type CommandDocItem, CommandMenu } from "@/components/command-menu";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/primitive/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { getDocs } from "@/features/doc/data/documents";
import {
	BLOG_CATEGORY,
	COMPONENTS_CATEGORY,
} from "@/features/doc/lib/constants";
import { getDocPath } from "@/features/doc/lib/url";

function NavDivider() {
	return (
		<Separator
			orientation="vertical"
			className="data-vertical:h-4 data-vertical:self-center max-sm:hidden"
		/>
	);
}

async function Navbar() {
	const GROUP_LABELS: Record<string, CommandDocItem["group"]> = {
		[BLOG_CATEGORY]: "Blog",
		[COMPONENTS_CATEGORY]: "Components",
	};

	const docs: CommandDocItem[] = (await getDocs()).flatMap((doc) => {
		const group = GROUP_LABELS[doc.metadata.category];
		if (!group) return [];

		return [
			{
				title: doc.metadata.title,
				href: getDocPath(doc.metadata.category, doc.slug),
				group,
			},
		];
	});

	return (
		<header className="bg-background screen-line-bottom sticky top-0 z-50 max-w-screen overflow-x-clip px-2">
			<div className="screen-line-bottom h-2 w-full" aria-hidden="true" />

			<div className="border-line mx-auto flex h-12 items-center justify-between border-x pr-3 pl-5 md:max-w-3xl">
				<BrandContextMenu />
				<div className="flex items-center gap-1.5">
					<NavLinks />
					<NavDivider />
					<CommandMenu docs={docs} />
					<NavDivider />
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}

export { Navbar };
