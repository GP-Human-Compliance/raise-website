// Language comes from the URL: /en/... is English, everything else German.
// Every page is prerendered in both languages (see src/routes/[[lang=lang]]),
// so crawlers get a separate, complete URL per language.
//
// getLocale() reads SvelteKit's page state, so call it during component
// init (or anywhere client-side) — that is where all content is read.

import { browser } from "$app/environment";
import { base } from "$app/paths";
import { page } from "$app/state";
import type { Locale } from "$lib/types";

export const DEFAULT_LOCALE: Locale = "de";

const STORAGE_KEY = "locale";

export function getLocale(): Locale {
    return page.params.lang === "en" ? "en" : DEFAULT_LOCALE;
}

/** Language-neutral path ("/", "/privacy") -> public path for a locale, without base. */
export function langPath(path: string, locale: Locale): string {
    if (locale === DEFAULT_LOCALE) return path;
    return path === "/" ? "/en/" : `/en${path}`;
}

/** Link target for a language-neutral path in the given (default: current) locale. */
export function localizedHref(path: string, locale: Locale = getLocale()): string {
    return base + langPath(path, locale);
}

/** Public pathname ("/en/privacy") -> language-neutral path ("/privacy"). */
export function neutralPath(pathname: string): string {
    const path = pathname.slice(base.length) || "/";
    if (path === "/en" || path === "/en/") return "/";
    return path.startsWith("/en/") ? path.slice(3) : path;
}

/** Remembers an explicit language choice for the next visit. */
export function rememberLocale(locale: Locale) {
    if (browser) localStorage.setItem(STORAGE_KEY, locale);
}

export function storedLocale(): Locale | null {
    if (!browser) return null;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "de" ? stored : null;
}
