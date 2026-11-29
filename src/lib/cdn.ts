import { env } from "@/env";

const CDN_BASE_URL = env.NEXT_PUBLIC_CDN_URL.replace(/\/+$/, "");

export function cdnUrl(path: string): string {
	const normalizedPath = path.replace(/^\/+/, "");
	return `${CDN_BASE_URL}/${normalizedPath}`;
}
