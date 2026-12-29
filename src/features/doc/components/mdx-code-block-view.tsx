/** biome-ignore-all lint/suspicious/noArrayIndexKey: none */
"use client";

import { DownloadIcon } from "lucide-react";
import type * as React from "react";

import { Button } from "@/components/ui/button";
import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockLine,
	CodeBlockTitle,
} from "@/components/ui/code-block";
import { track } from "@/lib/events";

type MdxCodeBlockViewProps = {
	code: string;
	filename: string;
	title?: string;
	icon: React.ReactNode;
	lines: {
		content: React.ReactNode;
		variant: "default" | "added" | "removed" | "highlighted";
	}[];
	lineNumbers: boolean;
	startLine: number;
	copy: boolean;
	wrap: boolean;
	download: boolean;
};

function downloadFile(value: string, filename: string) {
	const url = URL.createObjectURL(new Blob([value], { type: "text/plain" }));
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}

export function MdxCodeBlockView({
	code,
	filename,
	title,
	icon,
	lines,
	lineNumbers,
	startLine,
	copy,
	wrap,
	download,
}: MdxCodeBlockViewProps) {
	const actions = (copy || download) && (
		<CodeBlockActions>
			{download && (
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label="Download"
					onClick={() => {
						downloadFile(code, filename);
						track("code_downloaded", { filename });
					}}
				>
					<DownloadIcon />
				</Button>
			)}
			{copy && (
				<CodeBlockCopyButton
					value={code}
					size="icon-sm"
					onCopySuccess={() => track("code_copied", { filename })}
				/>
			)}
		</CodeBlockActions>
	);

	return (
		<CodeBlock className="not-typeset my-6">
			{title ? (
				<CodeBlockHeader>
					<CodeBlockTitle className="flex items-center">
						{icon}
						{title}
					</CodeBlockTitle>
					{actions}
				</CodeBlockHeader>
			) : (
				actions
			)}
			<CodeBlockContent
				className="max-h-96"
				wrap={wrap}
				lineNumbers={lineNumbers}
				startLine={startLine}
			>
				{lines.map((line, index) => (
					<CodeBlockLine
						key={index}
						variant={line.variant}
						className={
							line.variant === "added"
								? "bg-emerald-500/10 after:text-emerald-600 dark:after:text-emerald-400"
								: undefined
						}
					>
						{line.content}
					</CodeBlockLine>
				))}
			</CodeBlockContent>
		</CodeBlock>
	);
}
