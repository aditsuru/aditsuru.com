export function getDocPath(category: string, slug: string) {
	return `/${category}/${slug}`;
}

export function getDocRawPath(category: string, slug: string) {
	return `/raw/${category}/${slug}.md`;
}
