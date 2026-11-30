import type { Handle } from "@sveltejs/kit";

// Runs at prerender time: sets <html lang> per page (see %lang% in app.html).
export const handle: Handle = ({ event, resolve }) =>
    resolve(event, {
        transformPageChunk: ({ html }) => html.replace("%lang%", event.params.lang === "en" ? "en" : "de"),
    });
