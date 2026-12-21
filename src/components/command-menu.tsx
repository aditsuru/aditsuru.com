"use client";

import {
	BoxIcon,
	BriefcaseIcon,
	ClapperboardIcon,
	LayersIcon,
	MonitorIcon,
	MoonIcon,
	NewspaperIcon,
	SearchIcon,
	StarIcon,
	SunIcon,
	UserIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { AditsuruMark } from "@/components/aditsuru-mark";
import { ReactIcon, XIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
	Command,
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

const ICON_STYLE = "text-muted-foreground size-4";

const PAGES = [
	{ title: "Home", href: "/", Icon: AditsuruMark },
	{ title: "Components", href: "/components", Icon: ReactIcon },
	{ title: "Blog", href: "/blog", Icon: NewspaperIcon },
	{ title: "Projects", href: "/projects", Icon: BoxIcon },
	{ title: "Picks", href: "/picks", Icon: ClapperboardIcon },
];

const SECTIONS = [
	{ title: "About", id: "about", keywords: ["bio", "me"], Icon: UserIcon },
	{
		title: "Socials",
		id: "socials",
		keywords: ["links", "contact", "profiles"],
		Icon: XIcon,
	},
	{
		title: "Blog",
		id: "blog",
		keywords: ["posts", "articles", "writing"],
		Icon: NewspaperIcon,
	},
	{
		title: "Featured",
		id: "featured",
		keywords: ["featured", "work", "portfolio", "projects"],
		Icon: StarIcon,
	},
	{
		title: "Stack",
		id: "stack",
		keywords: ["tech", "tools", "skills"],
		Icon: LayersIcon,
	},
	{
		title: "Experience",
		id: "experience",
		keywords: ["jobs", "career", "work history", "background"],
		Icon: BriefcaseIcon,
	},
];

const THEMES = [
	{ title: "Light", value: "light", Icon: SunIcon },
	{ title: "Dark", value: "dark", Icon: MoonIcon },
	{ title: "System", value: "system", Icon: MonitorIcon },
] as const;

export type CommandDocItem = {
	title: string;
	href: string;
	group: "Blog" | "Components";
};

export const CommandMenu = ({ docs }: { docs: CommandDocItem[] }) => {
	const [open, setOpen] = useState(false);
	const router = useRouter();
	const { setTheme } = useTheme();
	const pathname = usePathname();

	useHotkeys("mod+k", (e: Event) => {
		e.preventDefault();
		setOpen((o) => !o);
	});

	const go = (href: string) => {
		setOpen(false);
		router.push(href);
	};

	const goToSection = (id: string) => {
		setOpen(false);

		if (pathname === "/") {
			// wait for the dialog to close and release the scroll lock
			setTimeout(() => {
				document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
				history.replaceState(null, "", `#${id}`);
			}, 150);
		} else {
			// from another page, navigate to home with the hash
			router.push(`/#${id}`);
		}
	};

	const changeTheme = (theme: (typeof THEMES)[number]["value"]) => {
		setTheme(theme);
		setOpen(false);
	};

	return (
		<>
			<Button
				variant="ghost"
				className="group"
				onClick={() => setOpen(true)}
				aria-label="Open command menu"
				aria-haspopup="dialog"
				aria-expanded={open}
				aria-keyshortcuts="Control+K Meta+K"
			>
				<SearchIcon className="text-muted-foreground group-hover:text-foreground size-4.5 transition-all" />
				<KbdGroup aria-hidden="true" className="hidden md:flex">
					<Kbd>Ctrl</Kbd>
					<Kbd>K</Kbd>
				</KbdGroup>
			</Button>

			<CommandDialog open={open} onOpenChange={setOpen} className="sm:max-w-lg">
				<Command className="bg-background">
					<CommandInput placeholder="Search…" aria-label="Search commands" />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>

						<CommandGroup heading="Pages">
							{PAGES.map(({ title, href, Icon }) => (
								<CommandItem
									key={href}
									value={`${title} page`}
									onSelect={() => go(href)}
								>
									<Icon className={ICON_STYLE} />
									{title}
								</CommandItem>
							))}
						</CommandGroup>

						<CommandGroup heading="Sections">
							{SECTIONS.map(({ title, id, keywords, Icon }) => (
								<CommandItem
									key={id}
									value={`${title} section`}
									keywords={keywords}
									onSelect={() => goToSection(id)}
								>
									<Icon className={ICON_STYLE} />
									{title}
								</CommandItem>
							))}
						</CommandGroup>

						<CommandGroup heading="Blog">
							{docs
								.filter(({ group }) => group === "Blog")
								.map(({ title, href }) => (
									<CommandItem
										key={href}
										value={`${title} page`}
										onSelect={() => go(href)}
									>
										<NewspaperIcon className={ICON_STYLE} />
										{title}
									</CommandItem>
								))}
						</CommandGroup>

						<CommandGroup heading="Theme">
							{THEMES.map(({ title, value, Icon }) => (
								<CommandItem
									key={value}
									value={`${title} theme`}
									onSelect={() => changeTheme(value)}
								>
									<Icon className={ICON_STYLE} />
									{title}
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</CommandDialog>
		</>
	);
};
