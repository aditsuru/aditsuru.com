"use client";

import {
	ArrowDownIcon,
	ArrowUpIcon,
	BoxIcon,
	BriefcaseIcon,
	ChartSplineIcon,
	ClapperboardIcon,
	CornerDownLeftIcon,
	DownloadIcon,
	LayersIcon,
	MailIcon,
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
import { useRef, useState } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { AditsuruMark, getMarkSVG } from "@/components/aditsuru-mark";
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
import { toast } from "@/components/ui/toast";
import { SOCIAL_LINKS } from "@/data/social-links";
import { BRAND_ASSETS_URL, USER } from "@/data/user";
import { type SocialPlatform, track, trackOnce } from "@/lib/events";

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
	{
		title: "Insights",
		id: "insights",
		keywords: [
			"analytics",
			"stats",
			"statistics",
			"metrics",
			"traffic",
			"visitors",
			"views",
			"page views",
			"sessions",
			"chart",
			"posthog",
		],
		Icon: ChartSplineIcon,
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
	const openRef = useRef(open);
	openRef.current = open;

	const router = useRouter();
	const { setTheme } = useTheme();
	const pathname = usePathname();

	useHotkeys("mod+k", (e: Event) => {
		e.preventDefault();
		const next = !openRef.current;
		if (next) {
			track("command_menu_opened", { method: "keyboard" });
		}
		setOpen(next);
	});

	const handleOpenClick = () => {
		track("command_menu_opened", { method: "click" });
		setOpen(true);
	};

	const go = (href: string, group: "page" | "blog" | "components" = "page") => {
		track("command_menu_navigated", { group, target: href });
		setOpen(false);
		router.push(href);
	};

	const goToSection = (id: string) => {
		track("command_menu_navigated", { group: "section", target: `#${id}` });
		setOpen(false);

		if (pathname === "/") {
			// wait for the dialog to close and release the scroll lock
			setTimeout(() => {
				document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
				history.replaceState(null, "", `#${id}`);
			}, 150);
		} else {
			// from another page, navigate to home with the hash
			router.push(`/#${id}`);
		}
	};

	const copyEmail = async () => {
		setOpen(false);
		try {
			await navigator.clipboard.writeText(USER.email);
			track("email_copy", { location: "command_menu" });
			toast.add({ type: "success", title: "Email copied" });
		} catch {
			toast.add({ type: "error", title: "Failed to copy email" });
		}
	};

	const openSocial = (platform: SocialPlatform, href: string) => {
		track("social_clicked", { platform, location: "command_menu" });
		setOpen(false);
		window.open(href, "_blank", "noopener,noreferrer");
	};

	const copyMark = async () => {
		setOpen(false);
		try {
			await navigator.clipboard.writeText(getMarkSVG());
			track("brand_asset_used", {
				action: "copy_svg",
				location: "command_menu",
			});
			toast.add({
				title: "Mark as SVG copied",
				type: "success",
			});
		} catch {
			toast.add({
				title: "Failed to copy SVG",
				type: "error",
			});
		}
	};

	const downloadAssets = async () => {
		setOpen(false);
		try {
			const response = await fetch(BRAND_ASSETS_URL);
			if (!response.ok) throw new Error();

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const link = document.createElement("a");
			link.href = blobUrl;
			link.download = "aditsuru-brand-assets.zip";
			document.body.appendChild(link);
			link.click();
			link.remove();

			URL.revokeObjectURL(blobUrl);
			track("brand_asset_used", {
				action: "download_assets",
				location: "command_menu",
			});
		} catch {
			toast.add({
				title:
					"We ran into a snag while preparing the files. Please try again.",
				type: "error",
			});
		}
	};

	const changeTheme = (theme: (typeof THEMES)[number]["value"]) => {
		trackOnce("theme_changed", { theme, location: "command_menu" });
		setTheme(theme);
		setOpen(false);
	};

	return (
		<>
			<Button
				variant="ghost"
				className="group rounded-none aria-expanded:bg-background"
				onClick={handleOpenClick}
				aria-label="Open command menu"
				aria-haspopup="dialog"
				aria-expanded={open}
				aria-keyshortcuts="Control+K Meta+K"
			>
				<SearchIcon className="size-4.5 text-muted-foreground transition-all group-hover:text-foreground" />
				<KbdGroup aria-hidden="true" className="hidden md:flex">
					<Kbd>Ctrl</Kbd>
					<Kbd>K</Kbd>
				</KbdGroup>
			</Button>

			<CommandDialog open={open} onOpenChange={setOpen} className="sm:max-w-lg">
				<Command className="bg-background">
					<CommandInput placeholder="Search…" aria-label="Search commands" />
					<CommandList className="my-2">
						<CommandEmpty>No results found.</CommandEmpty>

						<CommandGroup heading="Pages">
							{PAGES.map(({ title, href, Icon }) => (
								<CommandItem
									key={href}
									value={`${title} page`}
									onSelect={() => go(href, "page")}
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
										onSelect={() => go(href, "blog")}
									>
										<NewspaperIcon className={ICON_STYLE} />
										{title}
									</CommandItem>
								))}
						</CommandGroup>

						<CommandGroup heading="Connect">
							<CommandItem
								value="Copy email contact"
								keywords={["mail", "contact", "hire", USER.email]}
								onSelect={copyEmail}
							>
								<MailIcon className={ICON_STYLE} />
								Copy Email
							</CommandItem>

							{SOCIAL_LINKS.map(({ title, href, platform, Icon }) => (
								<CommandItem
									key={platform}
									value={`${title} social`}
									keywords={["social", "connect", "link"]}
									onSelect={() => openSocial(platform, href)}
								>
									<Icon className={ICON_STYLE} />
									{title}
								</CommandItem>
							))}
						</CommandGroup>

						<CommandGroup heading="Brand">
							<CommandItem
								value="Copy mark as SVG"
								keywords={["logo", "brand", "svg", "icon"]}
								onSelect={copyMark}
							>
								<AditsuruMark className={ICON_STYLE} />
								Copy Mark as SVG
							</CommandItem>

							<CommandItem
								value="Download brand assets"
								keywords={["logo", "brand", "zip", "kit"]}
								onSelect={downloadAssets}
							>
								<DownloadIcon className={ICON_STYLE} />
								Download Brand Assets
							</CommandItem>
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

					<div className="flex items-center justify-between border-t border-line px-4 py-2 text-sm text-muted-foreground max-sm:hidden">
						<div className="pl-2px size-6">
							<AditsuruMark />
						</div>
						<div className="flex items-center gap-4">
							<div className="flex items-center gap-2">
								<Kbd>esc</Kbd>
								<span>To close</span>
							</div>
							<div className="flex items-center gap-2">
								<Kbd>
									<CornerDownLeftIcon />
									<span className="sr-only">Enter</span>
								</Kbd>
								<span>To select</span>
							</div>

							<div className="flex items-center gap-2">
								<KbdGroup>
									<Kbd>
										<ArrowUpIcon />
										<span className="sr-only">Up</span>
									</Kbd>
									<Kbd>
										<ArrowDownIcon />
										<span className="sr-only">Down</span>
									</Kbd>
								</KbdGroup>
								<span>To navigate</span>
							</div>
						</div>
					</div>
				</Command>
			</CommandDialog>
		</>
	);
};
