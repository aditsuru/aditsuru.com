import { cdnUrl } from "@/lib/cdn";

export const USER = {
	displayName: "Aditya Chandra",
	email: "me@aditsuru.com",
	handle: "aditsuru",
	avatars: [
		{
			src: cdnUrl("avatar/adi-v1.webp"),
			alt: "Ghibli Profile Picture",
		},
		{
			src: "https://avatars.githubusercontent.com/u/193064835?v=4",
			alt: "Github Profile Picture",
		},
	],
	flipSentences: [
		"Design Engineer.",
		"I make things on the internet.",
		"Curious about how things work.",
		"A little too picky about spacing.",
	],
};

export const BRAND_ASSETS_URL = cdnUrl("brand/brand-assets-v2.zip");
