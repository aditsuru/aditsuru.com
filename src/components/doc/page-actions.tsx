"use client";

import { useTiks } from "@rexa-developer/tiks/react";
import { CheckIcon, ChevronDownIcon, CopyIcon, XIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
	ClaudeIcon,
	CursorIcon,
	GitHubIcon,
	GrokIcon,
	OpenAIIcon,
	SciraIcon,
	V0Icon,
} from "@/components/icons";
import { CopyStateIcon } from "@/components/primitive/copy-button";
import { Button } from "@/components/ui/button";
import {
	ButtonGroup,
	ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { CopyState } from "@/hooks/use-copy-to-clipboard";

const RESET_DELAY_MS = 1500;

export function LLMCopyButton({ content }: { content: string }) {
	const [state, setState] = useState<CopyState>("idle");
	const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

	const { success, error } = useTiks();

	useEffect(() => {
		return () => clearTimeout(resetTimer.current);
	}, []);

	const handleCopy = async () => {
		if (state !== "idle") return;

		try {
			await navigator.clipboard.writeText(content);
			success();
			setState("done");
		} catch {
			error();
			setState("error");
		}

		clearTimeout(resetTimer.current);
		resetTimer.current = setTimeout(() => setState("idle"), RESET_DELAY_MS);
	};

	return (
		<Button
			className="h-7 gap-1.5 border-none px-2 text-[0.8125rem] active:scale-none"
			variant="secondary"
			size="sm"
			aria-label="Copy page"
			onClick={handleCopy}
		>
			<CopyStateIcon
				state={state}
				idleIcon={<CopyIcon strokeWidth={1.75} />}
				doneIcon={<CheckIcon strokeWidth={1.75} />}
				errorIcon={<XIcon strokeWidth={1.75} />}
			/>
			<span className="max-[28rem]:hidden">Copy page</span>
		</Button>
	);
}

function getPrompt(url: string, isComponent?: boolean) {
	if (isComponent) {
		return `I'm looking at this component documentation: ${url}
I want to use it in a React (TypeScript) project.
Help me understand how to use it step-by-step, including explaining key concepts, showing practical examples with TypeScript code, and pointing out common pitfalls.
Be ready to answer follow-up questions and help debug issues based on the documentation.`;
	}

	return `Read ${url}, I want to ask questions about it.`;
}

export function ViewOptions({
	markdownUrl,
	isComponent = false,
}: {
	markdownUrl: string;
	isComponent?: boolean;
}) {
	const items = useMemo(() => {
		const fullMarkdownUrl =
			typeof window !== "undefined"
				? new URL(markdownUrl, window.location.origin).toString()
				: markdownUrl;

		const q = getPrompt(fullMarkdownUrl, isComponent);

		const _items = [
			{
				title: "Open in GitHub",
				// Source files remain .mdx even though the public URL uses .md
				href: `https://github.com/ncdai/chanhdai.com/blob/main/src/features/doc/content/${markdownUrl.replace(/^\//, "").replace(/\.md$/, ".mdx")}`,
				icon: GitHubIcon,
			},
			{
				title: "Open in ChatGPT",
				href: `https://chatgpt.com/?${new URLSearchParams({
					hints: "search",
					q,
				})}`,
				icon: OpenAIIcon,
			},
			{
				title: "Open in Claude",
				href: `https://claude.ai/new?${new URLSearchParams({
					q,
				})}`,
				icon: ClaudeIcon,
			},
			{
				title: "Open in Cursor",
				href: `https://cursor.com/link/prompt?${new URLSearchParams({
					text: q,
				})}`,
				icon: CursorIcon,
			},
			{
				title: "Open in Grok",
				href: `https://grok.com/?${new URLSearchParams({
					q,
				})}`,
				icon: GrokIcon,
			},
			{
				title: "Open in Scira AI",
				href: `https://scira.ai/?${new URLSearchParams({
					q,
				})}`,
				icon: SciraIcon,
			},
		];

		if (isComponent) {
			_items.splice(2, 0, {
				title: "Open in v0",
				href: `https://v0.app/?${new URLSearchParams({
					q,
				})}`,
				icon: V0Icon,
			});
		}

		return _items;
	}, [markdownUrl, isComponent]);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						className="size-7 border-none active:scale-none"
						variant="secondary"
						size="icon-sm"
						aria-label="View Options"
					/>
				}
			>
				<ChevronDownIcon className="mt-0.5 size-4" strokeWidth={1.75} />
			</DropdownMenuTrigger>

			<DropdownMenuContent
				className="w-fit"
				align="start"
				alignOffset={-6}
				collisionPadding={16}
				finalFocus={false}
			>
				{items.map(({ title, href, icon: Icon }) => (
					<DropdownMenuItem
						key={href}
						render={<a href={href} rel="noopener" target="_blank" />}
					>
						<Icon />
						{title}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export function LLMCopyButtonWithViewOptions({
	content,
	markdownUrl,
	isComponent = false,
}: {
	content: string;
	markdownUrl: string;
	isComponent?: boolean;
}) {
	return (
		<ButtonGroup>
			<LLMCopyButton content={content} />
			<ButtonGroupSeparator className="border-secondary border-y-4 data-vertical:my-0 dark:bg-white/20" />
			<ViewOptions markdownUrl={markdownUrl} isComponent={isComponent} />
		</ButtonGroup>
	);
}
