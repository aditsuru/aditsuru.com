"use client";

import { EllipsisIcon, LinkIcon, ShareIcon } from "lucide-react";
import { LinkedInIcon, XIcon } from "@/components/icons";

import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { track } from "@/lib/events";

export function DocShareMenu({ title, url }: { title: string; url: string }) {
	const absoluteUrl = url.startsWith("http")
		? url
		: typeof window !== "undefined"
			? new URL(url, window.location.origin).toString()
			: url;

	const urlEncoded = encodeURIComponent(absoluteUrl);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						className="size-7 active:scale-none"
						variant="eink"
						size="icon-sm"
						aria-label="Share"
					/>
				}
			>
				<ShareIcon strokeWidth={1.75} />
			</DropdownMenuTrigger>

			<DropdownMenuContent
				className="w-fit rounded-none"
				align="start"
				alignOffset={-6}
				collisionPadding={16}
				finalFocus={false}
			>
				<DropdownMenuItem
					onClick={async () => {
						const ok = await copyText(absoluteUrl);
						if (ok) {
							track("doc_shared", { method: "copy_link" });
							toast.add({ type: "success", title: "Link copied" });
						}
					}}
				>
					<LinkIcon strokeWidth={1.75} />
					Copy link
				</DropdownMenuItem>

				<DropdownMenuItem
					onClick={() => track("doc_shared", { method: "x" })}
					render={
						<a
							href={`https://x.com/intent/tweet?url=${urlEncoded}`}
							target="_blank"
							rel="noopener"
						/>
					}
				>
					<XIcon />
					Share on X
				</DropdownMenuItem>

				<DropdownMenuItem
					onClick={() => track("doc_shared", { method: "linkedin" })}
					render={
						<a
							href={`https://www.linkedin.com/sharing/share-offsite?url=${urlEncoded}`}
							target="_blank"
							rel="noopener"
						/>
					}
				>
					<LinkedInIcon />
					Share on LinkedIn
				</DropdownMenuItem>

				{typeof navigator !== "undefined" && "share" in navigator && (
					<DropdownMenuItem
						closeOnClick={false}
						onClick={() => {
							navigator
								.share({ title, url: absoluteUrl })
								.then(() => track("doc_shared", { method: "native" }))
								.catch(() => {});
						}}
					>
						<EllipsisIcon strokeWidth={1.75} />
						Other app
					</DropdownMenuItem>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export const copyText = async (text: string) => {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		return false;
	}
};
