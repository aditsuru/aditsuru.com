import { env } from "@/env";

export function urlToName(url: string) {
	return url.replace(/(^\w+:|^)\/\//, "");
}

export function addQueryParams(
	urlString: string,
	query: Record<string, string>
): string {
	try {
		const url = new URL(urlString);

		for (const [key, value] of Object.entries(query)) {
			url.searchParams.set(key, value);
		}

		return url.toString();
	} catch {
		return urlString;
	}
}

export function absoluteUrl(path: string) {
	return new URL(path, env.NEXT_PUBLIC_APP_URL).toString();
}

export function createHeadingUrl(id: string) {
	if (typeof window === "undefined") {
		return `#${id}`;
	}

	const url = new URL(window.location.href);

	url.hash = id;

	return url.toString();
}
