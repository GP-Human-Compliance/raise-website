<script lang="ts">
    // Per-page <head> tags for search engines and link previews.
    // `path` is the language-neutral path ("/", "/privacy"); canonical and
    // hreflang URLs always point at the production domain.
    import { getLocale, langPath } from "$lib/locale";
    import type { Locale } from "$lib/types";

    const SITE_URL = "https://www.raise-app.de";

    let { title, description = "", path }: { title: string; description?: string; path: string } = $props();

    const locale = getLocale();
    const urlFor = (l: Locale) => SITE_URL + langPath(path, l);
</script>

<svelte:head>
    <title>{title}</title>
    {#if description}
        <meta name="description" content={description} />
        <meta property="og:description" content={description} />
    {/if}
    <link rel="canonical" href={urlFor(locale)} />
    <link rel="alternate" hreflang="de" href={urlFor("de")} />
    <link rel="alternate" hreflang="en" href={urlFor("en")} />
    <link rel="alternate" hreflang="x-default" href={urlFor("de")} />
    <meta property="og:title" content={title} />
    <meta property="og:url" content={urlFor(locale)} />
    <meta property="og:locale" content={locale === "en" ? "en_US" : "de_DE"} />
</svelte:head>
