import type { Metadata } from "next";
import {
	Caveat,
	DM_Sans,
	Geist,
	Geist_Mono,
	IBM_Plex_Serif,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/app/providers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollToTop } from "@/components/scroll-to-top";
import { APPLE_ICON, sharedOpenGraph } from "@/config/metadata";
import { env } from "@/env";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const fontHandwritten = Caveat({
	weight: ["400", "500"],
	display: "swap",
	variable: "--font-handwritten",
});

export const dmSans = DM_Sans({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-dm-sans",
});

export const ibmPlexSerif = IBM_Plex_Serif({
	weight: ["400", "500"],
	subsets: ["latin"],
	display: "swap",
	variable: "--font-serif",
});

export const metadata: Metadata = {
	metadataBase: env.NEXT_PUBLIC_APP_URL,
	title: {
		default: "Adi — Design Engineer",
		template: "%s | aditsuru",
	},
	description:
		"I'm Adi, a self-taught design engineer building thoughtful web experiences with Next.js, TypeScript, PostgreSQL, GSAP and Motion.",
	applicationName: "aditsuru",
	authors: [{ name: "Adi", url: env.NEXT_PUBLIC_APP_URL }],
	creator: "Adi",
	openGraph: { ...sharedOpenGraph, type: "website" },
	twitter: { card: "summary_large_image", creator: "@aditsuru" },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
	icons: { apple: APPLE_ICON },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn(
				"h-full",
				"antialiased",
				"font-sans",
				"dark",
				geistSans.variable,
				geistMono.variable,
				geist.variable,
				fontHandwritten.variable,
				dmSans.variable,
				ibmPlexSerif.variable
			)}
			suppressHydrationWarning
			data-scroll-behavior="smooth"
		>
			<body>
				<Providers>
					<div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
						<Navbar />
						<main>{children}</main>
						<Footer />
					</div>
					<ScrollToTop />
				</Providers>
			</body>
		</html>
	);
}
