import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

export const env = createEnv({
	// Server-only secrets
	server: {
		GITHUB_TOKEN: z.string(),
		GITHUB_WEBHOOK_SECRET: z.string(),
		CONTENT_LOCAL_DIR: z.string().optional(),

		POSTHOG_PROJECT_ID: z.string().optional(),
		POSTHOG_API_KEY: z.string().optional(),
	},

	// Public variables
	client: {
		NEXT_PUBLIC_CDN_URL: z.url().default("http://localhost:3000"),
		NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
	},

	experimental__runtimeEnv: {
		NEXT_PUBLIC_CDN_URL: process.env.NEXT_PUBLIC_CDN_URL,
		NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
	},

	// Treat empty strings ("") as undefined
	emptyStringAsUndefined: true,
});
