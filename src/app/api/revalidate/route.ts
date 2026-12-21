import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { DOC_GITHUB_CONFIG } from "@/config/site";
import { env } from "@/env";

const { BRANCH } = DOC_GITHUB_CONFIG;

function isValidSignature(body: string, signature: string | null): boolean {
	if (!signature) return false;

	const expected = `sha256=${createHmac("sha256", env.GITHUB_WEBHOOK_SECRET)
		.update(body)
		.digest("hex")}`;

	const a = Buffer.from(signature);
	const b = Buffer.from(expected);

	// timingSafeEqual throws if lengths differ, so check first
	return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
	// Must be the raw body: the signature is computed over the exact bytes
	const body = await request.text();

	if (!isValidSignature(body, request.headers.get("x-hub-signature-256"))) {
		return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
	}

	const event = request.headers.get("x-github-event");

	if (event === "ping") {
		return NextResponse.json({ ok: true, message: "pong" });
	}

	if (event !== "push") {
		return NextResponse.json({ ok: true, ignored: event });
	}

	let payload: { ref?: string };
	try {
		payload = JSON.parse(body);
	} catch {
		return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
	}

	if (payload.ref !== `refs/heads/${BRANCH}`) {
		return NextResponse.json({ ok: true, ignored: payload.ref });
	}

	revalidateTag(DOC_GITHUB_CONFIG.CACHE_TAG, { expire: 0 });

	return NextResponse.json({ revalidated: true });
}
