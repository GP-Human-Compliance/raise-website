// Active UI locale.
//
// The site is prerendered at build time, where there is no localStorage, so
// the store always starts at DEFAULT_LOCALE. That way the prerendered HTML
// (what crawlers see) and the first client render (hydration) agree. After
// mount, the root layout calls initLocale(), which switches to the visitor's
// stored choice; the layout re-mounts the page via {#key $locale}, so every
// component re-reads its content in the new language.

import { browser } from "$app/environment";
import type { Locale } from "$lib/types";
import { get, writable } from "svelte/store";

export const DEFAULT_LOCALE: Locale = "de";

const STORAGE_KEY = "locale";

export const locale = writable<Locale>(DEFAULT_LOCALE);

/** Current locale, read once (components re-read it on re-mount). */
export function getLocale(): Locale {
    return get(locale);
}

/** Switches the UI language and remembers the choice. */
export function setLocale(next: Locale) {
    if (browser) localStorage.setItem(STORAGE_KEY, next);
    locale.set(next);
}

/** Applies the visitor's stored language. Call once, client-side, after mount. */
export function initLocale() {
    if (!browser) return;
    if (localStorage.getItem(STORAGE_KEY) === "en") locale.set("en");
}
