export type EmojiDef = {
	/** File name inside the CDN's `emoji/` folder. */
	file: string;
	/** Icon height; becomes `--icon-size`. Defaults to 1em. */
	size?: string;
	/** Width-to-height aspect ratio (e.g. `2` or `48 / 24`). Defaults to 1. */
	ratio?: number;
	/** Overrides the automatic baseline offset for this icon. */
	align?: string;
	/** Flips a white source file to black in light mode (.inline-icon-invert). */
	invert?: boolean;
};

export type EmojiName = keyof typeof EMOJI;

export const EMOJI = {
	"spidey-eyes": {
		file: "spidey-eyes-v2.svg",
		size: "1.75em",
		invert: true,
	},
} as const satisfies Record<string, EmojiDef>;
