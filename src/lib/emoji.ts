import { EMOJI, type EmojiDef, type EmojiName } from "@/data/emoji";
import { cdnUrl } from "@/lib/cdn";

export function emoji(name: EmojiName) {
	const { file, size, ratio, align, invert }: EmojiDef = EMOJI[name];

	const classes = invert ? "inline-icon inline-icon-invert" : "inline-icon";
	const style = [
		size && `--icon-size: ${size}`,
		ratio && `--icon-ratio: ${ratio}`,
		align && `vertical-align: ${align}`,
	]
		.filter(Boolean)
		.join("; ");

	return `<img src="${cdnUrl(`/emoji/${file}`)}" alt="" class="${classes}"${style ? ` style="${style}"` : ""} aria-hidden="true" loading="lazy" />`;
}
