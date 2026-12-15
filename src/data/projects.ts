import type { ProjectItemProps } from "@/components/features/projects/project-item";
import { cdnUrl } from "@/lib/cdn";

export const PROJECTS: ProjectItemProps[] = [
	{
		id: "glimpse",
		featured: true,
		title: "Glimpse",
		description:
			"A full-stack social platform with a Redis-backed trending feed, grouped notifications, and built-in moderation for reports, bans, and DMCA takedowns. Open source on [GitHub](https://github.com/aditsuru/glimpse).",
		demoUrl: "https://glimpse.aditsuru.com",
		skills: [
			"TypeScript",
			"Next.js",
			"PostgreSQL",
			"Drizzle",
			"Redis",
			"Better-Auth",
			"AWS S3",
			"oRPC",
		],
		start: "02.2026",
		end: "07.2026",
		coverSrc: cdnUrl("/projects/glimpse-v1.webp"),
		coverAlt: "Dark-themed Glimpse profile page with sidebar navigation",
	},
	{
		id: "aditsuru.com",
		featured: true,
		title: "aditsuru.com",
		description:
			"A digital space for my projects, experiments, and creative work. Open source on [GitHub](https://github.com/aditsuru/aditsuru.com).",
		demoUrl: "https://github.com/aditsuru/aditsuru.com",
		skills: ["TypeScript", "Next.js", "React", "Tailwind CSS", "shadcn/ui"],
		start: "10.2026",
		coverSrc: cdnUrl("projects/aditsuru-com-v1.webp"),
		coverAlt:
			"Dark portfolio homepage with an isometric wireframe logo and a profile photo labeled Aditya Chandra, Design Engineer",
	},
	{
		id: "stackclub",
		featured: true,
		title: "StackClub",
		description:
			"A freelance agency landing page with smooth GSAP animations, including the logo, branding, and graphics I designed for it.",
		demoUrl: "https://stackclub.aditsuru.com",
		skills: [
			"TypeScript",
			"Next.js",
			"GSAP",
			"Tailwind CSS",
			"Figma",
			"Brand Identity",
			"Graphic Design",
		],
		start: "03.2026",
		end: "03.2026",
		coverSrc: cdnUrl("projects/stackclub-v1.webp"),
		coverAlt:
			"Landing page for StackClub with a bold blue hero section and the headline 'Ship Fast'",
	},
];
