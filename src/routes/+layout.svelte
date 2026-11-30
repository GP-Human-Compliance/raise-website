<script lang="ts">
    import { initLocale, locale } from "$lib/locale";
    import ConfigProvider from "$lib/contexts/ConfigProvider.svelte";
    import "$lib/styles/app.css";
    import { onMount } from "svelte";

    let { children } = $props();

    // Prerendered HTML is German; switch to the visitor's stored language now.
    onMount(initLocale);

    $effect(() => {
        document.documentElement.lang = $locale;
    });
</script>

<ConfigProvider>
    <!-- Re-mount the page on language change so every section re-reads its content. -->
    {#key $locale}
        {@render children()}
    {/key}
</ConfigProvider>
