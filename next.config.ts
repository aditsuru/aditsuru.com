import type { NextConfig } from "next";
import "./src/env";

const nextConfig: NextConfig = {
	/* config options */
	cacheComponents: true,
	partialPrefetching: true,
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
	transpilePackages: ["next-mdx-remote"],

	// posthog-js config
	async rewrites() {
		return [
			{
				source: "/drift/static/:path*",
				destination: "https://us-assets.i.posthog.com/static/:path*",
			},
			{
				source: "/drift/array/:path*",
				destination: "https://us-assets.i.posthog.com/array/:path*",
			},
			{
				source: "/drift/:path*",
				destination: "https://us.i.posthog.com/:path*",
			},
		];
	},
};

export default nextConfig;
