export const BLOG_TOPICS = ["life", "nextjs", "curiosity", "other"] as const;

export type BlogTopic = (typeof BLOG_TOPICS)[number];

export const BLOG_TOPIC_LABELS: Record<BlogTopic, string> = {
	life: "Life & Milestones",
	nextjs: "Next.js Guides",
	curiosity: "Rabbit Holes",
	other: "Everything Else",
};
