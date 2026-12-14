import { CodeXmlIcon, LightbulbIcon } from "lucide-react";

import type { Experience } from "@/components/features/experiences/experience-types";
import { cdnUrl } from "@/lib/cdn";

export const EXPERIENCES: Experience[] = [
	{
		id: "stackclub",
		companyName: "StackClub",
		companyLogo: cdnUrl("/logos/stackclub-v1.webp"),
		companyWebsite: "https://stackclub.aditsuru.com",
		location: "India",
		locationType: "Remote",
		positions: [
			{
				id: "1",
				title: "Founder & Design Engineer",
				employmentPeriod: {
					start: "12.2026",
				},
				employmentType: "Self-employed",
				icon: <CodeXmlIcon />,
				description: `- Founded StackClub, an independent design and development studio focused on modern web experiences.
- Designed and built the [StackClub landing page](https://stackclub.aditsuru.com) from concept to deployment.
- Established the studio's brand identity.
- Manage end-to-end product execution, from UI/UX design in Figma to production-ready frontend code.
`,
				// - Managed core business operations, including handling client relationships, project planning, pricing, and delivery.
				skills: [
					"TypeScript",
					"Next.js",
					"GSAP",
					"UI/UX Design",
					"Brand Design",
					"Figma",
					"Project Management",
					// "Client Management",
					// "Project Scoping",
					"Business Development",
				],
				isExpanded: true,
			},
		],
		isCurrentEmployer: true,
	},
	{
		id: "homies-tech-innovation",
		companyName: "Homies - Tech & Innovation",
		companyLogo: cdnUrl("/logos/homies-tech-innovation-v1.webp"),
		companyWebsite: "https://github.com/Homies-Tech-Innovation",
		location: "India",
		locationType: "Remote",
		positions: [
			{
				id: "1",
				title: "Community Lead",
				employmentPeriod: {
					start: "12.2024", // Update with your exact start/end dates
					end: "05.2026",
				},
				employmentType: "Community",
				icon: <LightbulbIcon />,
				description: `- Built and managed an online tech community of 100–200 members focused on learning and collaboration.
- Coordinated multiple projects, managing task distribution, team collaboration, timelines, and progress toward delivery.
- Organized group discussions, peer learning sessions, and open-source prototype builds on [Discord](https://discord.gg/HP2YPGSrWU).
- Guided members through foundational programming concepts, workflows, and project planning.`,
				skills: [
					"Leadership",
					"Project Management",
					"Team Coordination",
					"Community Building",
					"Git & GitHub",
					"Web Development",
				],
			},
		],
	},
];
