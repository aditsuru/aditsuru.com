"use client";

import {
	CodeBlockCommand,
	convertNpmCommand,
} from "@/components/code-block-command";
import { track } from "@/lib/events";

export function MdxCommandBlock({ command }: { command: string }) {
	return (
		<div className="not-typeset my-6">
			<CodeBlockCommand
				{...convertNpmCommand(command)}
				onCopySuccess={(data) => track("command_copied", data)}
			/>
		</div>
	);
}
