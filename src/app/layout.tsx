import type { Metadata, Viewport } from "next";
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
import { siteJsonLd } from "@/config/json-ld";
import {
	APPLE_ICON,
	AUTHOR_NAME,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
	sharedOpenGraph,
	X_HANDLE,
} from "@/config/metadata";
import { META_THEME_COLORS } from "@/config/site";
import { JsonLdScript } from "@/lib/json-ld";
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
	metadataBase: new URL(SITE_URL),

	// "Projects" becomes "Projects | aditsuru"
	title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
	description: SITE_DESCRIPTION,

	applicationName: SITE_NAME,
	authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
	creator: AUTHOR_NAME,
	publisher: AUTHOR_NAME,

	// No title, description or url: each page supplies its own
	openGraph: { ...sharedOpenGraph, type: "website" },

	twitter: {
		card: "summary_large_image",
		site: X_HANDLE,
		creator: X_HANDLE,
	},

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

	// app/favicon.ico is linked automatically
	icons: { apple: APPLE_ICON },
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	themeColor: META_THEME_COLORS.light,
};

// Thanks @shadcn-ui, @tailwindcss
// biome-ignore lint/complexity/noUselessStringRaw: none
const darkModeScript = String.raw`
  try {
    if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
    }
  } catch (_) {}

  try {
    if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) {
      document.documentElement.classList.add('os-macos')
    }
  } catch (_) {}
`;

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
			<head>
				<script
					type="text/javascript"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: none
					dangerouslySetInnerHTML={{ __html: darkModeScript }}
				/>
			</head>
			<body>
				<JsonLdScript data={siteJsonLd} />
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
