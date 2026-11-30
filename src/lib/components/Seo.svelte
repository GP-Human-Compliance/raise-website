<script lang="ts">
    // Per-page <head> tags for search engines and link previews.
    // `path` is the page's public path; canonical/og:url always point at the
    // production domain, independent of where the build is served from.
    const SITE_URL = "https://www.raise-app.de";

    let { title, description = "", path }: { title: string; description?: string; path: string } = $props();

    const url = SITE_URL + path;
</script>

<svelte:head>
    <title>{title}</title>
    {#if description}
        <meta name="description" content={description} />
        <meta property="og:description" content={description} />
    {/if}
    <link rel="canonical" href={url} />
    <meta property="og:title" content={title} />
    <meta property="og:url" content={url} />
</svelte:head>
