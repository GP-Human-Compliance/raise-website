import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [tailwindcss(), sveltekit()],
    define: {
        // Copyright year in the footer, fixed per build/deploy.
        __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
    },
    ssr: {
        // @rive-app/canvas ships as CommonJS; let Vite bundle it for the
        // prerender step so its named exports (Rive, Layout, …) resolve.
        noExternal: ["@rive-app/canvas"],
    },
});
