import type { Root } from "hast";
import { visit } from "unist-util-visit";

// Keeps the text after the language on a code fence, so components can read it.
export function rehypeCodeMeta() {
	return (tree: Root) => {
		visit(tree, "element", (node) => {
			const meta = (node.data as { meta?: string } | undefined)?.meta;

			if (node.tagName === "code" && meta) {
				node.properties.metastring = meta;
			}
		});
	};
}
