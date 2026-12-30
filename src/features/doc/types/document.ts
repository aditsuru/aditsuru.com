import * as z from "zod";
import { BLOG_TOPICS } from "@/features/doc/lib/topics";

const isoDate = z
	.union([z.string().min(1), z.date()])
	.pipe(z.coerce.date())
	.transform((d) => d.toISOString());

export const frontmatterSchema = z.object({
	title: z.string().trim().min(1),
	description: z.string().trim().min(1),
	cover: z.string().trim().min(1),
	createdAt: isoDate,
	updatedAt: isoDate.optional(),
	pinned: z.boolean().optional(),
	featured: z.boolean().optional(),
	topic: z.enum(BLOG_TOPICS).default("other"),
	draft: z.boolean().optional(),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;

/** `category` is derived from the content subfolder, not written in frontmatter. */
export type DocMetadata = Frontmatter & { category: string };

export type Doc = {
	metadata: DocMetadata;
	slug: string;
	content: string;
};

export type DocListItem = Omit<Doc, "content">;
