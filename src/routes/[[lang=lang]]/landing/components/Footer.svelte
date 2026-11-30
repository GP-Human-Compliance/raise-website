<script lang="ts">
    import CustomDialog from "$lib/components/CustomDialog.svelte";
    import { getLocale, localizedHref } from "$lib/locale";
    import { getBetaAgreement, getFooterData, getImprint, getLegal, getPrivacyPolicy } from "$lib/strapiClient";

    let legalOpen: boolean = $state(false);
    let impressOpen: boolean = $state(false);
    let privacyOpen: boolean = $state(false);
    let betaAgreementOpen: boolean = $state(false);

    const { legalLinkText, imprintLinkText, privacyLinkText, betaLinkText, logo: logoUrl } = getFooterData();

    // Legal links are real <a href> links so crawlers (and "open in new tab")
    // reach the standalone pages; a plain click still opens the dialog.
    function openDialog(event: MouseEvent, open: () => void) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        open();
    }

    // Visible publisher line: plain text that every crawler and AI reader keeps
    // (unlike JSON-LD, which many text extractors drop).
    const publisher = {
        de: { before: "raise ist ein Produkt der", after: ", Neustadt an der Weinstraße." },
        en: { before: "raise is a product of", after: ", Neustadt an der Weinstraße, Germany." },
    }[getLocale()];

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    function handleOpenBetaAgreement() {
        betaAgreementOpen = true;
    }
    function handleCloseBetaAgreement() {
        betaAgreementOpen = false;
    }

    function handleOpenLegal() {
        legalOpen = true;
    }
    function handleCloseLegal() {
        legalOpen = false;
    }

    function handleOpenImpress() {
        impressOpen = true;
    }
    function handleCloseImpress() {
        impressOpen = false;
    }

    function handleOpenPrivacy() {
        privacyOpen = true;
    }
    function handleClosePrivacy() {
        privacyOpen = false;
    }
</script>

<CustomDialog open={betaAgreementOpen} onClose={handleCloseBetaAgreement} fetchFunction={getBetaAgreement}/>
<CustomDialog open={legalOpen} onClose={handleCloseLegal} fetchFunction={getLegal}/>
<CustomDialog open={impressOpen} onClose={handleCloseImpress} fetchFunction={getImprint}/>
<CustomDialog open={privacyOpen} onClose={handleClosePrivacy} fetchFunction={getPrivacyPolicy}/>

<div class="w-full px-5 py-20 md:px-10 md:py-20 bg-black">
    <div class="max-w-[1060px] mx-auto px-4">
        <div class="bg-black text-white flex justify-between items-center">
            <div class="flex items-center space-x-3">
                <a href={localizedHref("/")}>
                    <div class="inline cursor-pointer" on:click={scrollToTop}>
                        <img src={logoUrl} alt="raise" class="w-auto h-[103px]" />
                    </div>
                </a>
            </div>

            <div class="flex flex-col text-right font-thin text-sm sm:text-base space-y-1">
                <a
                    href={localizedHref("/terms")}
                    on:click={(e) => openDialog(e, handleOpenLegal)}
                    class="hover:underline hover:text-[#4FCAA7] transition-colors">{legalLinkText}</a>
                <a
                    href={localizedHref("/privacy")}
                    on:click={(e) => openDialog(e, handleOpenPrivacy)}
                    class="hover:underline hover:text-[#4FCAA7] transition-colors">{privacyLinkText}</a>
                <a
                    href={localizedHref("/beta")}
                    on:click={(e) => openDialog(e, handleOpenBetaAgreement)}
                    class="hover:underline hover:text-[#4FCAA7] transition-colors">{betaLinkText}</a>
                <a
                    href={localizedHref("/imprint")}
                    on:click={(e) => openDialog(e, handleOpenImpress)}
                    class="hover:underline hover:text-[#4FCAA7] transition-colors">{imprintLinkText}</a>
            </div>
        </div>
        <p class="mt-12 text-xs sm:text-sm font-thin text-white/60">
            {publisher.before}
            <a href="https://www.gp-hc.de" class="hover:underline hover:text-[#4FCAA7] transition-colors">GP Human Compliance GmbH</a>{publisher.after}
        </p>
    </div>
</div>
