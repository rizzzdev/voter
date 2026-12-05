import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// adapter-node for Node/Bun runtime containerized deployment
		adapter: adapter(),
		// SECURITY_AUDIT.md #10 — no external origins anywhere in this app (fonts/CSS/JS are all
		// self-hosted, see src/app.css), so this is deliberately locked to 'self' everywhere.
		// mode: 'auto' lets SvelteKit hash the one static inline <script> in src/app.html (the
		// dark-mode class toggle) automatically instead of needing 'unsafe-inline' for scripts.
		// style-src keeps 'unsafe-inline' because some components set dynamic inline style="..."
		// (e.g. progress-bar.svelte's vote-percentage width) — inline STYLE is a much smaller
		// XSS surface than inline SCRIPT, so this is the standard pragmatic CSP tradeoff.
		csp: {
			mode: 'auto',
			directives: {
				'default-src': ['self'],
				'base-uri': ['self'],
				'object-src': ['none'],
				'frame-ancestors': ['none'],
				'form-action': ['self'],
				'img-src': ['self', 'data:', 'blob:'],
				'font-src': ['self'],
				'style-src': ['self', 'unsafe-inline'],
				'script-src': ['self'],
				'connect-src': ['self']
			}
		}
	}
};

export default config;
