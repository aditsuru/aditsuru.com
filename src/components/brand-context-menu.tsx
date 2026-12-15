"use client";

import { ArrowUpRightIcon, DownloadIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AditsuruMark, getMarkSVG } from "@/components/aditsuru-mark";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { toast } from "@/components/ui/toast";
import { BRAND_ASSETS_URL } from "@/data/user";

function BrandContextMenu() {
	const pathname = usePathname();

	const handleOpenInNewTab = () => {
		window.open("/", "_blank", "noopener,noreferrer");
	};

	const handleCopyMark = async () => {
		try {
			await navigator.clipboard.writeText(getMarkSVG());
			toast.add({
				title: "Mark as SVG copied",
				type: "success",
			});
		} catch (error) {
			console.error("Failed to copy SVG:", error);
		}
	};

	const handleDownloadAssets = async () => {
		try {
			const response = await fetch(BRAND_ASSETS_URL);
			if (!response.ok) throw new Error();

			const blob = await response.blob();
			const blobUrl = URL.createObjectURL(blob);

			const link = document.createElement("a");
			link.href = blobUrl;
			link.download = "aditsuru-brand-assets.zip";
			document.body.appendChild(link);
			link.click();
			link.remove();

			URL.revokeObjectURL(blobUrl);
		} catch {
			toast.add({
				title:
					"We ran into a snag while preparing the files. Please try again.",
				type: "error",
			});
		}
	};

	return (
		<ContextMenu>
			<ContextMenuTrigger>
				<Link
					href="/"
					aria-label="Home"
					className="flex shrink-0 items-center"
					onClick={(e) => {
						if (pathname === "/") {
							e.preventDefault();
							window.scrollTo({ top: 0, behavior: "instant" });
						}
					}}
				>
					<AditsuruMark className="text-foreground size-8" />
				</Link>
			</ContextMenuTrigger>
			<ContextMenuContent className="border-border min-w-48 border">
				<ContextMenuItem onClick={handleOpenInNewTab}>
					<ArrowUpRightIcon />
					Open Link In New Tab
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem onClick={handleCopyMark}>
					<AditsuruMark />
					Copy Mark as SVG
				</ContextMenuItem>
				<ContextMenuItem onClick={handleDownloadAssets}>
					<DownloadIcon />
					Download Brand Assets
				</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	);
}

export { BrandContextMenu };
