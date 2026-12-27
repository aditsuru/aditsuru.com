import type { Metadata } from "next";
import { env } from "@/env";
import { cdnUrl } from "@/lib/cdn";

export const SITE_URL = env.NEXT_PUBLIC_APP_URL;
export const SITE_NAME = "aditsuru";
export const SITE_TITLE = "Aditya Chandra — Design Engineer"; // ~50-60 chars
export const SITE_DESCRIPTION =
	"I'm Aditya Chandra, a Design Engineer crafting crisp interfaces, full-stack experiences, fluid interactions, and thoughtful details that make software feel intuitive."; // ~155 chars
export const AUTHOR_NAME = "Aditya Chandra";
export const X_HANDLE = "@aditsuru";
export const APPLE_ICON = cdnUrl("brand/apple-touch-icon.png");

export const sharedOpenGraph = {
	siteName: SITE_NAME,
	locale: "en_IN",
	images: [
		{
			url: cdnUrl("brand/og-image.png"),
			width: 1200,
			height: 630,
			alt: "Aditya Chandra (aditsuru) — minimalist light AT monogram logo on a dark background",
			type: "image/png",
		},
	],
} satisfies Metadata["openGraph"];
