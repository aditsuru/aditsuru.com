import type { Metadata } from "next";
import { cdnUrl } from "@/lib/cdn";

export const APPLE_ICON = cdnUrl("apple-touch-icon.png");

export const sharedOpenGraph = {
	siteName: "aditsuru",
	locale: "en_IN",
	images: [
		{
			url: cdnUrl("og-image.png"),
			width: 1200,
			height: 630,
			alt: "Adi — Design Engineer",
		},
	],
} satisfies Metadata["openGraph"];
