"use client";

import {
	CodeBlockCommand,
	convertNpmCommand,
} from "@/components/code-block-command";

export function MdxCommandBlock({ command }: { command: string }) {
	return (
		<div className="not-typeset my-6">
			<CodeBlockCommand {...convertNpmCommand(command)} />
		</div>
	);
}
