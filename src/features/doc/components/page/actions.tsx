"use client";

import { useTiks } from "@rexa-developer/tiks/react";
import { CheckIcon, ChevronDownIcon, CopyIcon, XIcon } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import {
	ClaudeIcon,
	CursorIcon,
	GrokIcon,
	MarkdownIcon,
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
import { type DocLLMAction, track } from "@/lib/events";

const cache = new Map<string, string>();

export function LLMCopyButton({ markdownUrl }: { markdownUrl: string }) {
	const [state, setState] = useState<CopyState>("idle");
	const [isCopying, setIsCopying] = useState(false);
	const operationRef = useRef(false);
	const { success, error } = useTiks();

	const handleCopy = async () => {
		if (operationRef.current) return;

		operationRef.current = true;

		const loadingTimer = setTimeout(() => {
			setIsCopying(true);
		}, 150);

		try {
			const cached = cache.get(markdownUrl);
			if (cached) {
				await navigator.clipboard.writeText(cached);
			} else {
				await navigator.clipboard.write([
					new ClipboardItem({
						"text/plain": fetch(markdownUrl)
							.then((res) => {
								if (!res.ok) throw new Error("Failed to load Markdown");
								return res.text();
							})
							.then((content) => {
								cache.set(markdownUrl, content);
								return content;
							}),
					}),
				]);
			}
			track("doc_llm_action", { action: "copy_markdown" });
			success();
			setState("done");
		} catch {
			error();
			setState("error");
		} finally {
			clearTimeout(loadingTimer);
			setIsCopying(false);
			await new Promise((resolve) => setTimeout(resolve, 1500));
			operationRef.current = false;
			setState("idle");
		}
	};

	return (
		<Button
			className="h-7 gap-1.5 border-none px-2 text-[0.8125rem] active:scale-none active:not-aria-[haspopup]:translate-y-0"
			variant="eink"
			size="sm"
			aria-busy={isCopying}
			disabled={isCopying}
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
	rawUrl,
	isComponent = false,
}: {
	rawUrl: string;
	isComponent?: boolean;
}) {
	const items = useMemo(() => {
		const q = getPrompt(rawUrl, isComponent);

		const _items: Array<{
			action: DocLLMAction;
			title: string;
			href: string;
			icon: typeof MarkdownIcon;
		}> = [
			{
				action: "view_markdown",
				title: "View as Markdown",
				href: rawUrl,
				icon: MarkdownIcon,
			},
			{
				action: "chatgpt",
				title: "Open in ChatGPT",
				href: `https://chatgpt.com/?q=${encodeURIComponent(q)}`,
				icon: OpenAIIcon,
			},
			{
				action: "claude",
				title: "Open in Claude",
				href: `https://claude.ai/new?${new URLSearchParams({
					q,
				})}`,
				icon: ClaudeIcon,
			},
			{
				action: "cursor",
				title: "Open in Cursor",
				href: `https://cursor.com/link/prompt?${new URLSearchParams({
					text: q,
				})}`,
				icon: CursorIcon,
			},
			{
				action: "grok",
				title: "Open in Grok",
				href: `https://grok.com/?${new URLSearchParams({
					q,
				})}`,
				icon: GrokIcon,
			},
			{
				action: "scira",
				title: "Open in Scira AI",
				href: `https://scira.ai/?${new URLSearchParams({
					q,
				})}`,
				icon: SciraIcon,
			},
		];

		if (isComponent) {
			_items.splice(2, 0, {
				action: "v0",
				title: "Open in v0",
				href: `https://v0.app/?${new URLSearchParams({
					q,
				})}`,
				icon: V0Icon,
			});
		}

		return _items;
	}, [rawUrl, isComponent]);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				className="rounded-none"
				render={
					<Button
						className="size-7 border-none active:scale-none"
						variant="eink"
						size="icon-sm"
						aria-label="View Options"
					/>
				}
			>
				<ChevronDownIcon className="mt-0.5 size-4" strokeWidth={1.75} />
			</DropdownMenuTrigger>

			<DropdownMenuContent
				className="w-fit rounded-none"
				align="start"
				alignOffset={-6}
				collisionPadding={16}
				finalFocus={false}
			>
				{items.map(({ action, title, href, icon: Icon }) => (
					<DropdownMenuItem
						key={href}
						onClick={() => track("doc_llm_action", { action })}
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
	markdownUrl,
	rawUrl,
	isComponent = false,
}: {
	markdownUrl: string;
	rawUrl: string;
	isComponent?: boolean;
}) {
	return (
		<ButtonGroup className="border border-foreground dark:border-muted-foreground [&>[data-slot][data-slot][data-slot]]:rounded-none!">
			<LLMCopyButton markdownUrl={markdownUrl} />
			<ButtonGroupSeparator className="border-y-4 border-foreground bg-foreground dark:border-muted-foreground dark:bg-muted-foreground data-vertical:my-0" />
			<ViewOptions rawUrl={rawUrl} isComponent={isComponent} />
		</ButtonGroup>
	);
}
