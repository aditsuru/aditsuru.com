export type SourceFile = {
	/** Path inside the content repo with forward slashes, e.g. "blog/welcome.mdx" */
	path: string;
	read: () => Promise<string>;
};
