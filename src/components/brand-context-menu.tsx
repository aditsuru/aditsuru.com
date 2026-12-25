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
import { track, trackOnce } from "@/lib/events";

function BrandContextMenu() {
	const pathname = usePathname();

	const handleOpenInNewTab = () => {
		window.open("/", "_blank", "noopener,noreferrer");
	};

	const handleCopyMark = async () => {
		try {
			await navigator.clipboard.writeText(getMarkSVG());
			track("brand_asset_used", {
				action: "copy_svg",
				location: "context_menu",
			});
			toast.add({
				title: "Mark as SVG copied",
				type: "success",
			});
		} catch {
			toast.add({
				title: "Failed to copy SVG",
				type: "error",
			});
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
			track("brand_asset_used", {
				action: "download_assets",
				location: "context_menu",
			});
		} catch {
			toast.add({
				title:
					"We ran into a snag while preparing the files. Please try again.",
				type: "error",
			});
		}
	};

	return (
		<ContextMenu
			onOpenChange={(open) => {
				if (open) {
					trackOnce("easter_egg_triggered", { name: "brand_context_menu" });
				}
			}}
		>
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
					<AditsuruMark className="text-foreground size-8.5" />
				</Link>
			</ContextMenuTrigger>
			<ContextMenuContent className="border-border border-px min-w-48">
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
