const WORDS_PER_MINUTE = 200;

export function getReadingMinutes(content: string): number {
	const text = content
		// Fenced code blocks, including longer outer fences
		.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, " ")
		.replace(/<[^>]+>/g, " ");
	const words =
		text.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0;

	return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
