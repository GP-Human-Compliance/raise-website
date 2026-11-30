<script lang="ts">
    import { getLogo, getStrapiBaseUrl } from "$lib/strapiClient";

    export let contentClass = "";

    const logoData: any = getLogo();

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
</script>

<div class="inline cursor-pointer" on:click={scrollToTop}>
    <img
        src={logoData?.data?.LogoUrl?.url ? `${getStrapiBaseUrl()}${logoData.data.LogoUrl.url}` : ""}
        alt={logoData?.data?.Alttext || "Logo"}
        class="w-auto {contentClass}" />
</div>
