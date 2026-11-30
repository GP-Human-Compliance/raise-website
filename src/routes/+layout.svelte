<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import ConfigProvider from "$lib/contexts/ConfigProvider.svelte";
    import { getLocale, localizedHref, neutralPath, storedLocale } from "$lib/locale";
    import "$lib/styles/app.css";
    import { onMount } from "svelte";

    let { children } = $props();

    const lang = $derived(getLocale());

    onMount(() => {
        // Visitors who switched to English before land on the English page.
        // (Only this direction: the old site stored "de" for everyone by default.)
        if (page.route.id && lang === "de" && storedLocale() === "en") {
            goto(localizedHref(neutralPath(page.url.pathname), "en") + page.url.hash, { replaceState: true });
        }
    });

    $effect(() => {
        document.documentElement.lang = lang;
    });
</script>

<ConfigProvider>
    <!-- Same route component serves both languages: re-mount on language change
         so every section re-reads its content. -->
    {#key lang}
        {@render children()}
    {/key}
</ConfigProvider>
