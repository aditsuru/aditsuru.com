import {
	BaseUIIcon,
	BunIcon,
	ClaudeIcon,
	CloudflareIcon,
	DockerIcon,
	FigmaIcon,
	GeminiIcon,
	GitHubIcon,
	GitIcon,
	GraphQLIcon,
	GSAPIcon,
	JsIcon,
	MongoDBIcon,
	MotionIcon,
	NextJSIcon,
	NodeJsIcon,
	OpenAIIcon,
	OpenPanelIcon,
	PostgreSQLIcon,
	PostHogIcon,
	PythonIcon,
	ReactIcon,
	RedisIcon,
	ShadcnUIIcon,
	TailwindCssIcon,
	TanStackIcon,
	TsIcon,
	VercelIcon,
} from "@/components/icons";

export type StackItem = {
	label: string;
	Icon: (props: React.ComponentProps<"svg">) => React.JSX.Element;
	href: string;
};

export type StackCategory = {
	category: string;
	items: StackItem[];
};

export const stack: StackCategory[] = [
	{
		category: "Language",
		items: [
			{
				label: "TypeScript",
				Icon: TsIcon,
				href: "https://www.typescriptlang.org",
			},
			{
				label: "JavaScript",
				Icon: JsIcon,
				href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
			},
			{
				label: "Python",
				Icon: PythonIcon,
				href: "https://www.python.org",
			},
		],
	},
	{
		category: "Frontend",
		items: [
			{ label: "React", Icon: ReactIcon, href: "https://react.dev" },
			{ label: "Next.js", Icon: NextJSIcon, href: "https://nextjs.org" },
			{
				label: "Tailwind CSS",
				Icon: TailwindCssIcon,
				href: "https://tailwindcss.com",
			},
			{
				label: "shadcn/ui",
				Icon: ShadcnUIIcon,
				href: "https://ui.shadcn.com",
			},
			{ label: "Base UI", Icon: BaseUIIcon, href: "https://base-ui.com" },
			{
				label: "TanStack",
				Icon: TanStackIcon,
				href: "https://tanstack.com",
			},
			{ label: "Motion", Icon: MotionIcon, href: "https://motion.dev" },
			{ label: "GSAP", Icon: GSAPIcon, href: "https://gsap.com" },
		],
	},
	{
		category: "Backend & Database",
		items: [
			{ label: "Node.js", Icon: NodeJsIcon, href: "https://nodejs.org" },
			{ label: "Bun", Icon: BunIcon, href: "https://bun.sh" },
			{
				label: "PostgreSQL",
				Icon: PostgreSQLIcon,
				href: "https://www.postgresql.org",
			},
			{
				label: "MongoDB",
				Icon: MongoDBIcon,
				href: "https://www.mongodb.com",
			},
			{ label: "Redis", Icon: RedisIcon, href: "https://redis.io" },
			{ label: "GraphQL", Icon: GraphQLIcon, href: "https://graphql.org" },
		],
	},
	{
		category: "Workflow & AI",
		items: [
			{ label: "Claude", Icon: ClaudeIcon, href: "https://claude.ai" },
			{
				label: "Gemini",
				Icon: GeminiIcon,
				href: "https://gemini.google.com",
			},
			{ label: "ChatGPT", Icon: OpenAIIcon, href: "https://chatgpt.com" },
			{ label: "Git", Icon: GitIcon, href: "https://git-scm.com" },
			{ label: "GitHub", Icon: GitHubIcon, href: "https://github.com" },
			{
				label: "Docker",
				Icon: DockerIcon,
				href: "https://www.docker.com",
			},
			{ label: "Vercel", Icon: VercelIcon, href: "https://vercel.com" },
			{
				label: "Cloudflare",
				Icon: CloudflareIcon,
				href: "https://www.cloudflare.com",
			},
		],
	},
	{
		category: "Analytics",
		items: [
			{
				label: "OpenPanel",
				Icon: OpenPanelIcon,
				href: "https://openpanel.dev",
			},
			{ label: "PostHog", Icon: PostHogIcon, href: "https://posthog.com" },
		],
	},
	{
		category: "Design",
		items: [{ label: "Figma", Icon: FigmaIcon, href: "https://www.figma.com" }],
	},
];
