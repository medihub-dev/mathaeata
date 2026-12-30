// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://mathaeata.org",
	integrations: [mdx(), sitemap()],
	redirects: {
		"/about": "/#about-notes",
		"/issues/001": "/issues/01",
		"/autors": "/authors",
		"/autors/[slug]": "/authors/[slug]",
	},
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
