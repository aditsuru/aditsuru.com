export type DocMetadata = {
	title: string;
	description?: string;
	createdAt: string;
	updatedAt?: string;
	pinned?: boolean;
	/** Derived from the content subfolder, not written in frontmatter. */
	category: string;
};

export type Doc = {
	metadata: DocMetadata;
	slug: string;
	content: string;
};
