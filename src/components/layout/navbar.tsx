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
			className="max-sm:hidden data-vertical:h-4 data-vertical:self-center"
		/>
	);
}

async function Navbar() {
	const GROUP_LABELS: Record<string, CommandDocItem["group"]> = {
		[BLOG_CATEGORY]: "Blog",
		[COMPONENTS_CATEGORY]: "Components",
	};

	let allDocs: Awaited<ReturnType<typeof getDocs>> = [];
	try {
		allDocs = await getDocs();
	} catch (error) {
		console.error("[navbar] Failed to load docs:", error);
	}

	const docs: CommandDocItem[] = allDocs.flatMap((doc) => {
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
		<header className="sticky top-0 z-50 max-w-screen overflow-x-clip bg-background px-2 screen-line-bottom">
			<div className="h-2 w-full screen-line-bottom" aria-hidden="true" />

			<div className="mx-auto flex h-12 items-center justify-between border-x border-line pr-3 pl-5 md:max-w-3xl">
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
