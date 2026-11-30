import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// Subpath when deployed at <user>.github.io/<repo>/ (no custom domain).
// Drop to '' once DNS points www.raise-app.de at GH Pages and a CNAME file
// is in static/ — at that point the site lives at the apex.
const basePath = process.env.BASE_PATH ?? '';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    preprocess: vitePreprocess(),
    kit: {
        adapter: adapter({
            // Unknown URLs: GitHub Pages serves 404.html (with HTTP 404), and
            // this SPA shell renders the app's error page there. Real routes
            // are prerendered (see src/routes/+layout.ts).
            fallback: '404.html'
        }),
        prerender: {
            // '*' covers the German pages; list the English ones explicitly
            // (they are also reachable via the language toggle links).
            entries: ['*', '/en/', '/en/privacy', '/en/imprint', '/en/terms', '/en/beta', '/en/landing']
        },
        paths: {
            base: basePath,
            relative: false
        }
    },
    compilerOptions: {
        // disable all warnings coming from node_modules and all accessibility warnings
        warningFilter: (warning) => {
            return warning.code.includes("ally_");
        },
    },
};

export default config;
