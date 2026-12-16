"use client";

import { XIcon } from "lucide-react";
import { useHotkeys } from "react-hotkeys-hook";
import { SearchIcon } from "@/components/icons";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";

import { useSearchQuery } from "./hooks/use-search-query";

export function PostSearchInput() {
	const { query, setQuery } = useSearchQuery();

	useHotkeys("esc", () => setQuery(null), { enableOnFormTags: true });

	return (
		<InputGroup className="border-foreground bg-background text-foreground has-[[data-slot=input-group-control]:focus-visible]:border-foreground dark:border-muted-foreground dark:bg-background rounded-none shadow-none">
			<InputGroupInput
				placeholder="Search blog…"
				value={query}
				aria-label="Search blog posts"
				onChange={(e) => {
					setQuery(e.target.value);
				}}
			/>

			<InputGroupAddon className="text-foreground" align="inline-start">
				<SearchIcon />
			</InputGroupAddon>

			<InputGroupAddon
				className="pr-2.25 data-[disabled=true]:hidden"
				align="inline-end"
				data-disabled={!query.length}
			>
				<InputGroupButton
					className="rounded-none border-none"
					size="icon-xs"
					title="Clear"
					aria-label="Clear search"
					onClick={() => setQuery(null)}
				>
					<XIcon />
				</InputGroupButton>
			</InputGroupAddon>
		</InputGroup>
	);
}
