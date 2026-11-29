import type {
	LyricLine,
	VinylCoverProps,
	VinylLyricsProps,
} from "@/components/vinyl-player";
import type { FestivalId } from "@/data/seasons";

const defaultLines: LyricLine[] = [
	{
		text: "We were too close to the stars",
		start: 1,
		end: 4.46,
		words: [
			{ text: "We", start: 1 },
			{ text: "were", start: 1.28 },
			{ text: "too", start: 1.55 },
			{ text: "close", start: 1.88 },
			{ text: "to", start: 2.48 },
			{ text: "the", start: 2.88 },
			{ text: "stars", start: 3.38 },
		],
	},
	{
		text: "I never knew somebody like you, somebody",
		start: 4.46,
		end: 9.49,
		words: [
			{ text: "I", start: 4.46 },
			{ text: "never", start: 4.68 },
			{ text: "knew", start: 5.18 },
			{ text: "somebody", start: 5.78 },
			{ text: "like", start: 6.98 },
			{ text: "you", start: 7.48 },
			{ text: "somebody", start: 8.18 },
		],
	},
	{
		text: "Falling just as hard",
		start: 9.49,
		end: 12.99,
		words: [
			{ text: "Falling", start: 9.49 },
			{ text: "just", start: 10.68 },
			{ text: "as", start: 11.18 },
			{ text: "hard", start: 11.58 },
		],
	},
	{
		text: "I'd rather lose somebody than use somebody",
		start: 12.99,
		end: 18.24,
		words: [
			{ text: "I'd", start: 12.99 },
			{ text: "rather", start: 13.28 },
			{ text: "lose", start: 13.88 },
			{ text: "somebody", start: 14.48 },
			{ text: "than", start: 15.68 },
			{ text: "use", start: 16.08 },
			{ text: "somebody", start: 16.58 },
		],
	},
	{
		text: "Maybe it's a blessing in disguise",
		start: 18.24,
		end: 24.42,
		words: [
			{ text: "Maybe", start: 18.24 },
			{ text: "it's", start: 19.08 },
			{ text: "a", start: 19.48 },
			{ text: "blessing", start: 19.88 },
			{ text: "in", start: 21.48 },
			{ text: "disguise", start: 21.88 },
		],
	},
	{
		text: "(I see myself in you)",
		start: 24.42,
		end: 26.66,
		words: [
			{ text: "I", start: 24.42 },
			{ text: "see", start: 24.68 },
			{ text: "myself", start: 25.08 },
			{ text: "in", start: 25.78 },
			{ text: "you", start: 26.08 },
		],
	},
	{
		text: "I see my reflection in your eyes",
		start: 26.66,
		end: 30.33,
		words: [
			{ text: "I", start: 26.66 },
			{ text: "see", start: 26.88 },
			{ text: "my", start: 27.18 },
			{ text: "reflection", start: 27.48 },
			{ text: "in", start: 28.48 },
			{ text: "your", start: 28.88 },
			{ text: "eyes", start: 29.38 },
		],
	},
];

const diwaliLines: LyricLine[] = [
	{
		text: "Mmm, सदियों से भी लंबी ये",
		start: 1,
		end: 3.922,
		words: [
			{ text: "Mmm", start: 1 },
			{ text: "सदियों", start: 1.25 },
			{ text: "से", start: 2.05 },
			{ text: "भी", start: 2.3 },
			{ text: "लंबी", start: 2.55 },
			{ text: "ये", start: 3.35 },
		],
	},
	{
		text: "मन की अमावसें हैं",
		start: 3.922,
		end: 6.579,
		words: [
			{ text: "मन", start: 3.922 },
			{ text: "की", start: 4.45 },
			{ text: "अमावसें", start: 4.75 },
			{ text: "हैं", start: 6.05 },
		],
	},
	{
		text: "और तू फुलझड़ियों वाले त्योहारों जैसी",
		start: 6.579,
		end: 10.831,
		words: [
			{ text: "और", start: 6.579 },
			{ text: "तू", start: 6.95 },
			{ text: "फुलझड़ियों", start: 7.25 },
			{ text: "वाले", start: 8.55 },
			{ text: "त्योहारों", start: 9.235 },
			{ text: "जैसी", start: 10.15 },
		],
	},
	{
		text: "चंदा भी दीवाना है तेरा",
		start: 10.831,
		end: 14.704,
		words: [
			{ text: "चंदा", start: 10.831 },
			{ text: "भी", start: 11.65 },
			{ text: "दीवाना", start: 11.9 },
			{ text: "है", start: 13.1 },
			{ text: "तेरा", start: 13.4 },
		],
	},
	{
		text: "जलती हैं तुझसे सारी चकोरियाँ",
		start: 14.704,
		end: 20.812,
		words: [
			{ text: "जलती", start: 14.704 },
			{ text: "हैं", start: 15.6 },
			{ text: "तुझसे", start: 15.9 },
			{ text: "सारी", start: 17.359 },
			{ text: "चकोरियाँ", start: 18.15 },
		],
	},
	{
		text: "काजल की सियाही से लिखी",
		start: 20.812,
		end: 25.063,
		words: [
			{ text: "काजल", start: 20.812 },
			{ text: "की", start: 21.55 },
			{ text: "सियाही", start: 21.8 },
			{ text: "से", start: 22.7 },
			{ text: "लिखी", start: 23.1 },
		],
	},
	{
		text: "हैं तूने जाने",
		start: 25.063,
		end: 27.065,
		words: [
			{ text: "हैं", start: 25.063 },
			{ text: "तूने", start: 25.35 },
			{ text: "जाने", start: 26.1 },
		],
	},
	{
		text: "कितनों की लव स्टोरियाँ",
		start: 27.065,
		end: 32.799,
		words: [
			{ text: "कितनों", start: 27.065 },
			{ text: "की", start: 28.05 },
			{ text: "लव", start: 28.4 },
			{ text: "स्टोरियाँ", start: 29.1 },
		],
	},
];

const christmasLines: LyricLine[] = [
	{
		text: "Can't hold me close, baby",
		start: 1,
		end: 6.25,
		words: [
			{ text: "Can't", start: 1 },
			{ text: "hold", start: 1.55 },
			{ text: "me", start: 2.15 },
			{ text: "close", start: 2.65 },
			{ text: "baby", start: 3.35 },
		],
	},
	{
		text: "I want you to know that I'm never leaving",
		start: 6.25,
		end: 9.49,
		words: [
			{ text: "I", start: 6.25 },
			{ text: "want", start: 6.45 },
			{ text: "you", start: 6.65 },
			{ text: "to", start: 6.85 },
			{ text: "know", start: 7.05 },
			{ text: "that", start: 7.35 },
			{ text: "I'm", start: 7.55 },
			{ text: "never", start: 7.85 },
			{ text: "leaving", start: 8.35 },
		],
	},
	{
		text: "'Cause I'm Mrs. Snow, 'til death we'll be freezing, yeah",
		start: 9.49,
		end: 12.94,
		words: [
			{ text: "'Cause", start: 9.49 },
			{ text: "I'm", start: 10.05 },
			{ text: "Mrs.", start: 10.3 },
			{ text: "Snow,", start: 10.85 },
			{ text: "'til", start: 11.35 },
			{ text: "death", start: 11.55 },
			{ text: "we'll", start: 11.95 },
			{ text: "be", start: 12.15 },
			{ text: "freezing,", start: 12.35 },
			{ text: "yeah", start: 12.85 },
		],
	},
	{
		text: "You are my home, my home for all seasons",
		start: 13.2,
		end: 16.47,
		words: [
			{ text: "You", start: 13.2 },
			{ text: "are", start: 13.4 },
			{ text: "my", start: 13.65 },
			{ text: "home,", start: 13.9 },
			{ text: "my", start: 14.45 },
			{ text: "home", start: 14.7 },
			{ text: "for", start: 15.15 },
			{ text: "all", start: 15.4 },
			{ text: "seasons", start: 15.7 },
		],
	},
	{
		text: "So come on, let's go",
		start: 16.47,
		end: 19.92,
		words: [
			{ text: "So", start: 16.47 },
			{ text: "come", start: 16.85 },
			{ text: "on,", start: 17.25 },
			{ text: "let's", start: 17.85 },
			{ text: "go", start: 18.45 },
		],
	},
];

const holiLines: LyricLine[] = [
	{
		text: "इतना मज़ा क्यूँ आ रहा है",
		start: 1,
		end: 4.85,
		words: [
			{ text: "इतना", start: 1 },
			{ text: "मज़ा", start: 1.75 },
			{ text: "क्यूँ", start: 2.55 },
			{ text: "आ", start: 3.05 },
			{ text: "रहा", start: 3.35 },
			{ text: "है", start: 4.15 },
		],
	},
	{
		text: "तूने हवा में भांग मिलाया",
		start: 5.13,
		end: 7.85,
		words: [
			{ text: "तूने", start: 5.13 },
			{ text: "हवा", start: 5.75 },
			{ text: "में", start: 6.35 },
			{ text: "भांग", start: 6.65 },
			{ text: "मिलाया", start: 7.15 },
		],
	},
	{
		text: "दुगना नशा क्यूँ हो रहा है",
		start: 8.02,
		end: 11.96,
		words: [
			{ text: "दुगना", start: 8.02 },
			{ text: "नशा", start: 8.95 },
			{ text: "क्यूँ", start: 9.75 },
			{ text: "हो", start: 10.25 },
			{ text: "रहा", start: 10.65 },
			{ text: "है", start: 11.35 },
		],
	},
	{
		text: "आँखों से मीठा तूने खिलाया",
		start: 12.16,
		end: 15.75,
		words: [
			{ text: "आँखों", start: 12.16 },
			{ text: "से", start: 12.95 },
			{ text: "मीठा", start: 13.25 },
			{ text: "तूने", start: 14.05 },
			{ text: "खिलाया", start: 14.55 },
		],
	},
	{
		text: "हो तेरी मलमल की कुर्ती गुलाबी हो गयी",
		start: 15.99,
		end: 20.14,
		words: [
			{ text: "हो", start: 15.99 },
			{ text: "तेरी", start: 16.25 },
			{ text: "मलमल", start: 16.75 },
			{ text: "की", start: 17.55 },
			{ text: "कुर्ती", start: 17.85 },
			{ text: "गुलाबी", start: 18.55 },
			{ text: "हो", start: 19.45 },
			{ text: "गयी", start: 19.7 },
		],
	},
	{
		text: "मनचली चाल कैसे नवाबी हो गयी तो",
		start: 20.34,
		end: 24.24,
		words: [
			{ text: "मनचली", start: 20.34 },
			{ text: "चाल", start: 21.15 },
			{ text: "कैसे", start: 21.85 },
			{ text: "नवाबी", start: 22.35 },
			{ text: "हो", start: 23.35 },
			{ text: "गयी", start: 23.6 },
			{ text: "तो", start: 24.05 },
		],
	},
	{
		text: "बलम पिचकारी जो तूने मुझे मारी",
		start: 24.44,
		end: 28.22,
		words: [
			{ text: "बलम", start: 24.44 },
			{ text: "पिचकारी", start: 25.05 },
			{ text: "जो", start: 26.05 },
			{ text: "तूने", start: 26.35 },
			{ text: "मुझे", start: 26.85 },
			{ text: "मारी", start: 27.45 },
		],
	},
	{
		text: "तो सीधी साधी छोरी शराबी हो गयी",
		start: 28.42,
		end: 32.3,
		words: [
			{ text: "तो", start: 28.42 },
			{ text: "सीधी", start: 28.75 },
			{ text: "साधी", start: 29.35 },
			{ text: "छोरी", start: 29.95 },
			{ text: "शराबी", start: 30.55 },
			{ text: "हो", start: 31.45 },
			{ text: "गयी", start: 31.7 },
		],
	},
];

const halloweenLines: LyricLine[] = [
	{
		text: "'Cause this is thriller",
		start: 1,
		end: 3.51,
		words: [
			{ text: "'Cause", start: 1 },
			{ text: "this", start: 1.55 },
			{ text: "is", start: 2.05 },
			{ text: "thriller", start: 2.35 },
		],
	},
	{
		text: "Thriller night",
		start: 3.51,
		end: 5.67,
		words: [
			{ text: "Thriller", start: 3.51 },
			{ text: "night", start: 4.45 },
		],
	},
	{
		text: "And no one's gonna save you",
		start: 5.67,
		end: 7.4,
		words: [
			{ text: "And", start: 5.67 },
			{ text: "no", start: 5.95 },
			{ text: "one's", start: 6.15 },
			{ text: "gonna", start: 6.55 },
			{ text: "save", start: 6.9 },
			{ text: "you", start: 7.15 },
		],
	},
	{
		text: "From the beast about to strike",
		start: 7.4,
		end: 9.08,
		words: [
			{ text: "From", start: 7.4 },
			{ text: "the", start: 7.65 },
			{ text: "beast", start: 7.85 },
			{ text: "about", start: 8.3 },
			{ text: "to", start: 8.7 },
			{ text: "strike", start: 8.85 },
		],
	},
	{
		text: "You know it's thriller",
		start: 9.08,
		end: 11.57,
		words: [
			{ text: "You", start: 9.08 },
			{ text: "know", start: 9.35 },
			{ text: "it's", start: 9.85 },
			{ text: "thriller", start: 10.2 },
		],
	},
	{
		text: "Thriller night",
		start: 11.57,
		end: 13.79,
		words: [
			{ text: "Thriller", start: 11.57 },
			{ text: "night", start: 12.5 },
		],
	},
	{
		text: "You're fighting for your life",
		start: 13.79,
		end: 15.15,
		words: [
			{ text: "You're", start: 13.79 },
			{ text: "fighting", start: 14.05 },
			{ text: "for", start: 14.65 },
			{ text: "your", start: 14.9 },
			{ text: "life", start: 15.05 },
		],
	},
	{
		text: "Inside a killer, thriller tonight, yeah",
		start: 15.15,
		end: 18.65,
		words: [
			{ text: "Inside", start: 15.15 },
			{ text: "a", start: 15.75 },
			{ text: "killer", start: 15.95 },
			{ text: "thriller", start: 16.65 },
			{ text: "tonight", start: 17.15 },
			{ text: "yeah", start: 18.05 },
		],
	},
];

export type Track = Pick<
	VinylCoverProps & VinylLyricsProps,
	"coverSrc" | "href" | "ariaLabel" | "lines"
>;

export type SeasonalTracks = {
	default: Track;
} & Partial<Record<FestivalId, Track>>;

export const SEASONAL_TRACKS: SeasonalTracks = {
	default: {
		coverSrc:
			"https://thumb.wikimedia.org/wikipedia/en/thumb/e/ec/The_Neighbourhood_-_The_Neighbourhood.jpg/250px-The_Neighbourhood_-_The_Neighbourhood.jpg",
		href: "https://open.spotify.com/track/2xql0pid3EUwW38AsywxhV?si=bcedd84155b74cdb",
		lines: defaultLines,
		ariaLabel: "Open Reflections by The Neighbourhood on Spotify",
	},
	diwali: {
		coverSrc:
			"https://thumb.wikimedia.org/wikipedia/en/thumb/3/3c/Kesariya_song_cover.jpg/250px-Kesariya_song_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
		href: "https://open.spotify.com/track/6VBhH7CyP56BXjp8VsDFPZ?si=5effb5e131c54604",
		lines: diwaliLines,
		ariaLabel: "Open Kesariya by Arijit Singh on Spotify",
	},
	christmas: {
		coverSrc:
			"https://thumb.wikimedia.org/wikipedia/en/thumb/b/b8/Sia_Snowman_Remix.jpeg/250px-Sia_Snowman_Remix.jpeg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
		href: "https://open.spotify.com/track/7uoFMmxln0GPXQ0AcCBXRq?si=ec14f05660e44f31",
		lines: christmasLines,
		ariaLabel: "Open Snowman by Sia on Spotify",
	},
	holi: {
		coverSrc:
			"https://thumb.wikimedia.org/wikipedia/en/thumb/1/1d/Yeh_Jawaani_Hai_Deewani_Soundtrack.jpg/250px-Yeh_Jawaani_Hai_Deewani_Soundtrack.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
		lines: holiLines,
		href: "https://open.spotify.com/track/18e3XXYCv4Tx8uUl1mP3CN?si=2e4a04f886564606",
		ariaLabel:
			"Open Balam Pichkari by Vishal Dadlani and Shalmali Kholgade on Spotify",
	},
	halloween: {
		coverSrc:
			"https://upload.wikimedia.org/wikipedia/en/9/9c/Thriller25.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail_unscaled&_=20260505142808",
		lines: halloweenLines,
		href: "https://open.spotify.com/track/5T7ywazdGIydr6JCW6t02j?si=02a59e6a70334831",
		ariaLabel: "Open Thriller by Michael Jackson on Spotify",
	},
};
