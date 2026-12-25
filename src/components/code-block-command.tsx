/** biome-ignore-all lint/a11y/noSvgWithoutTitle: none */
"use client";

import { ScrollArea } from "@base-ui/react/scroll-area";
import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { useMemo } from "react";
import { getIconForPackageManager } from "@/components/icons";
import { CopyButton } from "@/components/primitive/copy-button";
import { IconSwap, IconSwapItem } from "@/components/primitive/icon-swap";
import {
	Tabs,
	TabsContent,
	TabsIndicator,
	TabsList,
	TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type PackageManager = "prompt" | "pnpm" | "yarn" | "npm" | "bun";

const packageManagerAtom = atomWithStorage<PackageManager>(
	"packageManager",
	"bun"
);

export function usePackageManager() {
	return useAtom(packageManagerAtom);
}

/**
 * Props for the CodeBlockCommand component.
 */
export type CodeBlockCommandProps = {
	/**
	 * Natural language instruction for AI agents to install a package or component.
	 */
	prompt?: string;
	/**
	 * Command to execute with pnpm package manager.
	 */
	pnpm?: string;

	/**
	 * Command to execute with yarn package manager.
	 */
	yarn?: string;

	/**
	 * Command to execute with npm package manager.
	 */
	npm?: string;

	/**
	 * Command to execute with bun package manager.
	 */
	bun?: string;

	/**
	 * Callback invoked when a command is successfully copied to clipboard.
	 *
	 * Receives an object containing the selected package manager and the copied command text.
	 * Useful for tracking user interactions or showing custom success notifications.
	 *
	 * @param data - Object containing copy operation details
	 * @param data.packageManager - The package manager that was selected when copying
	 * @param data.command - The actual command text that was copied
	 *
	 * @example
	 * ```tsx
	 * <CodeBlockCommand
	 *   pnpm="pnpm add react"
	 *   onCopySuccess={({ packageManager, command }) => {
	 *     console.log(`Copied ${command} for ${packageManager}`)
	 *   }}
	 * />
	 * ```
	 */
	onCopySuccess?: (data: {
		packageManager: PackageManager;
		command: string;
	}) => void;

	/**
	 * Callback invoked when copying to clipboard fails.
	 *
	 * Receives the error object for debugging or showing custom error messages.
	 *
	 * @param error - The error that occurred during the copy operation
	 *
	 * @example
	 * ```tsx
	 * <CodeBlockCommand
	 *   pnpm="pnpm add react"
	 *   onCopyError={(error) => {
	 *     console.error('Copy failed:', error)
	 *   }}
	 * />
	 * ```
	 */
	onCopyError?: (error: Error) => void;
};

export function CodeBlockCommand({
	prompt,
	pnpm,
	yarn,
	npm,
	bun,
	onCopySuccess,
	onCopyError,
}: CodeBlockCommandProps) {
	const [packageManager, setPackageManager] = usePackageManager();

	const tabs = useMemo(() => {
		return {
			prompt,
			pnpm,
			yarn,
			npm,
			bun,
		};
	}, [prompt, pnpm, yarn, npm, bun]);

	const tabsFiltered = useMemo(
		() => Object.entries(tabs).filter(([, value]) => !!value),
		[tabs]
	);

	return (
		<div className="relative overflow-hidden border">
			<Tabs
				className="gap-0"
				value={packageManager}
				onValueChange={(value) => {
					setPackageManager(value as PackageManager);
				}}
			>
				<ScrollArea.Root className="shadow-border w-full pr-10 shadow-[inset_0_-1px_0_0]">
					<TabsList
						className={cn(
							"[&_svg]:text-muted-foreground h-10 max-w-full justify-start rounded-none bg-transparent p-0 pl-4 inset-ring-0 dark:bg-transparent [&_svg]:size-4 [&_svg]:shrink-0",
							"[--scroll-area-overflow-x-end:inherit] [--scroll-area-overflow-x-start:inherit]",
							"mask-linear-[to_right,transparent_0,black_min(2.5rem,var(--scroll-area-overflow-x-start)),black_calc(100%-min(2.5rem,var(--scroll-area-overflow-x-end,2.5rem))),transparent_100%]"
						)}
						render={<ScrollArea.Viewport />}
					>
						<IconSwap>
							<IconSwapItem className="mr-2" key={packageManager}>
								{getIconForPackageManager(packageManager)}
							</IconSwapItem>
						</IconSwap>

						{tabsFiltered.map(([key]) => {
							return (
								<TabsTrigger
									key={key}
									className="h-7 rounded-lg p-0 px-2 font-mono"
									value={key}
								>
									{key}
								</TabsTrigger>
							);
						})}

						<TabsIndicator className="bg-foreground dark:bg-foreground h-0.5 translate-y-0 rounded-none ring-0" />
					</TabsList>
				</ScrollArea.Root>

				{tabsFiltered.map(([key, value]) => {
					return (
						<TabsContent key={key} value={key}>
							<pre
								data-pm={key}
								className="group/tabs-content-pre overscroll-x-contain p-4 leading-6 not-data-[pm=prompt]:overflow-x-auto"
							>
								<code
									data-slot="code-block"
									data-language="bash"
									className="text-sm/none text-muted-foreground font-mono group-data-[pm=prompt]/tabs-content-pre:whitespace-normal"
								>
									<span className="select-none group-data-[pm=prompt]/tabs-content-pre:hidden">
										${" "}
									</span>
									{value}
								</code>
							</pre>
						</TabsContent>
					);
				})}
			</Tabs>

			<CopyButton
				className="absolute top-2 right-2 z-10 size-6 rounded-md border-none [&_svg:not([class*='size-'])]:size-3.5"
				variant="ghost"
				size="icon-sm"
				text={tabs[packageManager] || ""}
				onCopySuccess={(copiedCommand) => {
					onCopySuccess?.({
						packageManager,
						command: copiedCommand,
					});
				}}
				onCopyError={onCopyError}
			/>
		</div>
	);
}

/**
 * Result of converting an npm command to all package managers.
 */
export type ConvertNpmCommandResult = {
	/**
	 * Command for pnpm package manager.
	 */
	pnpm: string;

	/**
	 * Command for yarn package manager.
	 */
	yarn: string;

	/**
	 * Command for npm package manager.
	 */
	npm: string;

	/**
	 * Command for bun package manager.
	 */
	bun: string;
};

/**
 * Converts a standard npm command into equivalent commands for pnpm, yarn, npm,
 * and bun. The result can be spread directly into `CodeBlockCommand` props.
 *
 * Supported command patterns:
 * - `npm install <pkg>` -> add commands for each manager
 * - `npx create-<name>` -> create commands for each manager
 * - `npm create <name>` -> create commands for each manager
 * - `npx <command>` -> execute commands for each manager
 * - `npm run <script>` -> run commands for each manager
 *
 * Unrecognized commands are returned as-is for all package managers.
 *
 * @param npmCommand - A standard npm/npx command string.
 * @returns An object with `pnpm`, `yarn`, `npm`, and `bun` command strings.
 *
 * @example
 * ```tsx
 * import { CodeBlockCommand, convertNpmCommand } from "@/components/ncdai/code-block-command"
 *
 * <CodeBlockCommand {...convertNpmCommand("npx shadcn add button")} />
 * ```
 */
export function convertNpmCommand(npmCommand: string): ConvertNpmCommandResult {
	// npm install
	if (npmCommand.startsWith("npm install")) {
		return {
			pnpm: npmCommand.replaceAll("npm install", "pnpm add"),
			yarn: npmCommand.replaceAll("npm install", "yarn add"),
			npm: npmCommand,
			bun: npmCommand.replaceAll("npm install", "bun add"),
		};
	}

	// npx create- (must be checked before generic npx)
	if (npmCommand.startsWith("npx create-")) {
		return {
			pnpm: npmCommand.replace("npx create-", "pnpm create "),
			yarn: npmCommand.replace("npx create-", "yarn create "),
			npm: npmCommand,
			bun: npmCommand.replace("npx", "bunx --bun"),
		};
	}

	// npm create
	if (npmCommand.startsWith("npm create")) {
		return {
			pnpm: npmCommand.replace("npm create", "pnpm create"),
			yarn: npmCommand.replace("npm create", "yarn create"),
			npm: npmCommand,
			bun: npmCommand.replace("npm create", "bun create"),
		};
	}

	// npx (general)
	if (npmCommand.startsWith("npx")) {
		return {
			pnpm: npmCommand.replace("npx", "pnpm dlx"),
			yarn: npmCommand.replace("npx", "yarn dlx"),
			npm: npmCommand,
			bun: npmCommand.replace("npx", "bunx --bun"),
		};
	}

	// npm run
	if (npmCommand.startsWith("npm run")) {
		return {
			pnpm: npmCommand.replace("npm run", "pnpm"),
			yarn: npmCommand.replace("npm run", "yarn"),
			npm: npmCommand,
			bun: npmCommand.replace("npm run", "bun"),
		};
	}

	return {
		pnpm: npmCommand,
		yarn: npmCommand,
		npm: npmCommand,
		bun: npmCommand,
	};
}
