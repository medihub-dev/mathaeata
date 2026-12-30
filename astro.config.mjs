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
		"/about": "/masthead",
		"/issues/001": "/issues/01",
		"/autors": "/authors",
		"/autors/[slug]": "/authors/[slug]",
		"/articles": "/",
		"/articles/boundary-condition-and-recurrence": "/",
		"/articles/relations-determinism-and-visible-notation": "/",
		"/articles/cantor-drift-and-ouroboros-studies": "/",
		"/articles/taxonomy-of-mathematical-poetry": "/",
		"/articles/atlas-of-formal-operations": "/",
		"/articles/freedom-within-deterministic-structures": "/",
	},
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
