import type { NextConfig } from "next";
import "./src/env";

const nextConfig: NextConfig = {
	/* config options here */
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
};

export default nextConfig;
