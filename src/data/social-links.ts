import {
	GitHubIcon,
	InstagramIcon,
	LinkedInIcon,
	XIcon,
} from "@/components/icons";

export const SOCIAL = {
	twitter: {
		title: "X (formerly Twitter)",
		hideTitle: true,
		handle: "@aditsuru",
		href: "https://x.com/aditsuru",
		Icon: XIcon,
	},
	github: {
		title: "GitHub",
		handle: "aditsuru",
		href: "https://github.com/aditsuru",
		Icon: GitHubIcon,
	},
	linkedin: {
		title: "LinkedIn",
		handle: "aditsuru",
		href: "https://linkedin.com/in/aditsuru",
		Icon: LinkedInIcon,
	},
	instagram: {
		title: "Instagram",
		handle: "aditsuru",
		href: "https://instagram.com/aditsuru",
		Icon: InstagramIcon,
	},
} satisfies Record<string, SocialLink>;

export const SOCIAL_LINKS: SocialLink[] = Object.values(SOCIAL);

export type SocialLink = {
	title: string;
	hideTitle?: boolean;
	handle: string;
	href: string;
	Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};
