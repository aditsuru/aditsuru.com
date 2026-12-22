import {
	GitHubIcon,
	InstagramIcon,
	LinkedInIcon,
	XIcon,
} from "@/components/icons";
import type { SocialPlatform } from "@/lib/events";

export const SOCIAL = {
	twitter: {
		title: "X (formerly Twitter)",
		hideTitle: true,
		handle: "@aditsuru",
		href: "https://x.com/aditsuru",
		Icon: XIcon,
		platform: "x",
	},
	github: {
		title: "GitHub",
		handle: "aditsuru",
		href: "https://github.com/aditsuru",
		Icon: GitHubIcon,
		platform: "github",
	},
	linkedin: {
		title: "LinkedIn",
		handle: "aditsuru",
		href: "https://linkedin.com/in/aditsuru",
		Icon: LinkedInIcon,
		platform: "linkedin",
	},
	instagram: {
		title: "Instagram",
		handle: "aditsuru",
		href: "https://instagram.com/aditsuru",
		Icon: InstagramIcon,
		platform: "instagram",
	},
} satisfies Record<string, SocialLink>;

export const SOCIAL_LINKS: SocialLink[] = Object.values(SOCIAL);

export type SocialLink = {
	title: string;
	hideTitle?: boolean;
	handle: string;
	href: string;
	Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	platform: SocialPlatform;
};
