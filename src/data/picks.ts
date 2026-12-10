import type { LucideIcon } from "lucide-react";
import { ClapperboardIcon, Gamepad2Icon, TvIcon } from "lucide-react";
import { cdnUrl } from "@/lib/cdn";

export type PickEntry = {
	title: string;
	imageSrc: string;
	imdbId?: string;
};

export type PickCollectionData = {
	title: string;
	icon?: LucideIcon;
	items: PickEntry[];
};

export const picks: PickCollectionData[] = [
	{
		title: "Movies",
		icon: ClapperboardIcon,
		items: [
			{
				title: "Interstellar",
				imageSrc: cdnUrl("/posters/interstellar-v1.webp"),
				imdbId: "tt0816692",
			},
			{
				title: "Oppenheimer",
				imageSrc: cdnUrl("/posters/oppenheimer-v2.webp"),
				imdbId: "tt15398776",
			},
			{
				title: "Inception",
				imageSrc: cdnUrl("/posters/inception-v1.webp"),
				imdbId: "tt1375666",
			},
			{
				title: "The Social Network",
				imageSrc: cdnUrl("/posters/the-social-network-v1.webp"),
				imdbId: "tt1285016",
			},
			{
				title: "Obsession",
				imageSrc: cdnUrl("/posters/obsession-v1.webp"),
				imdbId: "tt37287335",
			},
		],
	},
	{
		title: "Animation",
		icon: TvIcon,
		items: [
			{
				title: "Cyberpunk: Edgerunners",
				imageSrc: cdnUrl("/posters/cyberpunk-v1.webp"),
				imdbId: "tt12590266",
			},
			{
				title: "Spider-Man: Across the Spider-Verse",
				imageSrc: cdnUrl("/posters/across-the-spider-verse-v1.webp"),
				imdbId: "tt9362722",
			},
			{
				title: "Arcane",
				imageSrc: cdnUrl("/posters/arcane-v1.webp"),
				imdbId: "tt11126994",
			},
			{
				title: "Takopi's Original Sin",
				imageSrc: cdnUrl("/posters/takopis-original-sin-v1.webp"),
				imdbId: "tt36988358",
			},
			{
				title: "Jujutsu Kaisen",
				imageSrc: cdnUrl("/posters/jujutsu-kaisen-v1.webp"),
				imdbId: "tt12343534",
			},
			{
				title: "Chainsaw Man",
				imageSrc: cdnUrl("/posters/chainsaw-man-v1.webp"),
				imdbId: "tt13616990",
			},
			{
				title: "Frieren: Beyond Journey's End",
				imageSrc: cdnUrl("/posters/frieren-beyond-journeys-end-v1.webp"),
				imdbId: "tt22248376",
			},
		],
	},
	{
		title: "Video Games",
		icon: Gamepad2Icon,
		items: [
			{
				title: "Minecraft",
				imageSrc: cdnUrl("/posters/minecraft-v1.webp"),
				imdbId: "tt2011970",
			},
			{
				title: "Until Then",
				imageSrc: cdnUrl("/posters/until-then-v1.webp"),
				imdbId: "tt32759425",
			},
			{
				title: "To The Moon",
				imageSrc: cdnUrl("/posters/to-the-moon-v1.webp"),
				imdbId: "tt3892998",
			},
			{
				title: "The Last of Us",
				imageSrc: cdnUrl("/posters/the-last-of-us-v1.webp"),
				imdbId: "tt6298000",
			},
			{
				title: "Grand Theft Auto VI",
				imageSrc: cdnUrl("/posters/gta-6-v1.webp"),
				imdbId: "tt18282598",
			},
			{
				title: "MiSide",
				imageSrc: cdnUrl("/posters/miside-v1.webp"),
				imdbId: "tt35079486",
			},
			{
				title: "Left 4 Dead 2",
				imageSrc: cdnUrl("/posters/left-4-dead-2-v1.webp"),
				imdbId: "tt1543024",
			},
			{
				title: "Elden Ring",
				imageSrc: cdnUrl("/posters/elden-ring-v1.webp"),
				imdbId: "tt10562854",
			},
		],
	},
];
