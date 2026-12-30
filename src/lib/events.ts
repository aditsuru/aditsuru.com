import posthog from "posthog-js";
import type { PackageManager } from "@/components/code-block-command";

export type SocialPlatform = "x" | "github" | "linkedin" | "instagram";

export type DocLLMAction =
	| "copy_markdown"
	| "view_markdown"
	| "chatgpt"
	| "claude"
	| "v0"
	| "cursor"
	| "grok"
	| "scira";

export type DocShareMethod = "copy_link" | "x" | "linkedin" | "native";

export type EasterEgg =
	| "spotlight_logo"
	| "avatar_swap"
	| "brand_context_menu"
	| "not_found_mark";

// Every custom event and its properties
export type Events = {
	email_copy: { location: "hero" | "command_menu" };
	social_clicked: {
		platform: SocialPlatform;
		location: "hero" | "footer" | "command_menu";
	};

	footer_link_clicked: {
		target: "source_code" | "adapted_from";
	};

	project_clicked: {
		project: string;
	};

	doc_llm_action: { action: DocLLMAction };
	doc_shared: { method: DocShareMethod };

	experience_clicked: { company: string };

	easter_egg_triggered: { name: EasterEgg };

	brand_asset_used: {
		action: "copy_svg" | "download_assets";
		location: "context_menu" | "command_menu";
	};

	command_menu_opened: { method: "keyboard" | "click" };
	command_menu_navigated: {
		group: "page" | "section" | "blog" | "components";
		target: string;
	};
	theme_changed: {
		theme: "light" | "dark" | "system";
		location: "navbar" | "hotkey" | "command_menu";
	};

	blog_search: { query: string; query_length: number };

	code_copied: { filename: string };
	code_downloaded: { filename: string };
	command_copied: { packageManager: PackageManager; command: string };
};

// Call from client components only
export function track<Name extends keyof Events>(
	name: Name,
	properties: Events[Name]
) {
	if (!posthog.__loaded) {
		if (process.env.NODE_ENV === "development") {
			console.debug("[track]", name, properties);
		}
		return;
	}

	posthog.capture(name, properties);
}

const trackedOnce = new Set<string>();

// Fires at most once per visit (persists across Next.js SPA navigations)
export function trackOnce<Name extends keyof Events>(
	name: Name,
	properties: Events[Name]
) {
	const key = `${name}:${JSON.stringify(properties)}`;
	if (trackedOnce.has(key)) return;
	trackedOnce.add(key);
	track(name, properties);
}
