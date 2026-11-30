// Every route is prerendered to its own HTML file at build time, so crawlers
// get the full content without running JavaScript. The app still hydrates
// and behaves as before in the browser.
export const prerender = true;
