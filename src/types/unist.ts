import type { Node } from "unist";

export interface UnistNode extends Node {
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: UnistNode[];
}

export interface UnistTree extends Node {
	children: UnistNode[];
}
