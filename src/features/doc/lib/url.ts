import { env } from "@/env";

export function getDocPath(category: string, slug: string) {
	return `/${category}/${slug}`;
}

export function getDocRawPath(category: string, slug: string) {
	return `/raw/${category}/${slug}.md`;
}

export function getAbsoluteUrl(path: string) {
	return new URL(path, env.NEXT_PUBLIC_APP_URL).toString();
}
