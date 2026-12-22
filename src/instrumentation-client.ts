import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

if (token && process.env.NODE_ENV === "production") {
	posthog.init(token, {
		api_host: "/relay",
		ui_host: "https://us.posthog.com",
		defaults: "2026-08-30",
		cookieless_mode: "always",
		disable_session_recording: true,
	});
}
