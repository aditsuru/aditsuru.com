// config/json-ld.ts
import type { Graph } from "schema-dts";
import {
	AUTHOR_NAME,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_URL,
} from "@/config/metadata";
import { cdnUrl } from "@/lib/cdn";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const siteJsonLd: Graph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Person",
			"@id": PERSON_ID,
			name: AUTHOR_NAME,
			alternateName: ["Adi", "aditsuru"],
			url: SITE_URL,
			image: cdnUrl("avatar/adi-v1.webp"),
			jobTitle: "Design Engineer",
			description: SITE_DESCRIPTION,
			sameAs: [
				"https://x.com/aditsuru",
				"https://github.com/aditsuru",
				"https://linkedin.com/in/aditsuru",
				"https://instagram.com/aditsuru",
			],
		},
		{
			"@type": "WebSite",
			"@id": WEBSITE_ID,
			name: SITE_NAME,
			alternateName: AUTHOR_NAME,
			url: SITE_URL,
			publisher: { "@id": PERSON_ID },
		},
	],
};
