import { cdnUrl } from "@/lib/cdn";
import { emoji } from "@/lib/emoji";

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
	about: `- Alright, let's do this one last time—I'm Adi, a **Design Engineer** who is still figuring things out, and I do that by building along the way.
- For the past few years, I've been designing websites, writing full-stack code, and obsessing over animations.
- I've always been pushing my frontend skills further, writing clean and dependable code! Open to freelance projects.
  
And I'm pretty sure you know the rest—if not, keep scrolling! ${emoji("spidey-eyes")}`,
	quote:
		"If there’s something you want in life, you have to go all out to claim it for yourself. Life’s more fun that way.",
};

export const BRAND_ASSETS_URL = cdnUrl("brand/brand-assets-v2.zip");
