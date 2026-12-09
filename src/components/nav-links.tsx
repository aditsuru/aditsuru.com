"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
	{ title: "Components", href: "/components" },
	{ title: "Blog", href: "/blog" },
	{ title: "Projects", href: "/projects" },
	{ title: "Picks", href: "/picks" },
] as const;

function NavLinks() {
	const pathname = usePathname();

	return (
		<nav
			aria-label="Main navigation"
			className="flex items-center gap-4 px-1.5 max-sm:hidden"
		>
			{NAV_ITEMS.map(({ title, href }) => {
				const isActive = pathname === href || pathname.startsWith(`${href}/`);

				return (
					<Link
						key={href}
						href={href}
						aria-current={isActive ? "page" : undefined}
						className={cn(
							"hover:text-foreground text-sm font-medium transition-colors",
							isActive ? "text-foreground" : "text-muted-foreground"
						)}
					>
						{title}
					</Link>
				);
			})}
		</nav>
	);
}

export { NavLinks };
