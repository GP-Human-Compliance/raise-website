<script lang="ts">
    // schema.org JSON-LD: machine-readable facts about the app, the website
    // and the company behind it. Read by search engines (Google, Bing) and AI
    // crawlers alike; it ties raise-app.de to the App Store / Google Play
    // listings and to the developer name shown there.
    import { getLocale, langPath } from "$lib/locale";
    import { getInfoSteps } from "$lib/strapiClient";

    const SITE_URL = "https://www.raise-app.de";
    const APPLE_STORE_URL = "https://apps.apple.com/de/app/raise-yours-to-decide/id6740918070";
    const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=de.entscheidungsos.app";
    const RAISE_GPT_URL = "https://yourstodecide.de";

    const locale = getLocale();

    const description = {
        de: "raise ist eine KI-gestützte App für bessere Entscheidungen: In 5 Schritten – Thema, Kriterien, Optionen, Bewertung, Entscheidung – führt sie dich wissenschaftlich fundiert zur passenden Wahl, im Alltag wie bei großen Lebensentscheidungen. Kostenlos für iOS und Android.",
        en: "raise is an AI-assisted app for better decisions: in 5 steps – topic, criteria, options, evaluation, decision – it guides you to the right choice on a scientific basis, for everyday and major life decisions. Free for iOS and Android.",
    }[locale];

    const steps = getInfoSteps()
        .infoSteps.sort((a: any, b: any) => a.sortOrder - b.sortOrder)
        .map((s: any) => `${s.title}: ${s.text.replace(/\s+/g, " ").trim()}`);

    const organization = {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "GP Human Compliance GmbH",
        // Developer name in the App Store
        alternateName: "Gutmensch Palatina Human Compliance GmbH",
        url: "https://www.gp-hc.de",
        email: "info@gp-hc.de",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Im Altenschemel 52",
            postalCode: "67435",
            addressLocality: "Neustadt an der Weinstraße",
            addressCountry: "DE",
        },
    };

    const graph = {
        "@context": "https://schema.org",
        "@graph": [
            organization,
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: "raise – yours to decide",
                inLanguage: locale,
                publisher: { "@id": organization["@id"] },
                about: { "@id": `${SITE_URL}/#app` },
            },
            {
                "@type": "MobileApplication",
                "@id": `${SITE_URL}/#app`,
                name: "raise – yours to decide",
                alternateName: "raise",
                description,
                url: SITE_URL + langPath("/", locale),
                applicationCategory: "LifestyleApplication",
                operatingSystem: "iOS, Android",
                inLanguage: ["de", "en"],
                featureList: steps,
                offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
                downloadUrl: [APPLE_STORE_URL, GOOGLE_PLAY_URL],
                sameAs: [APPLE_STORE_URL, GOOGLE_PLAY_URL],
                publisher: { "@id": organization["@id"] },
                author: { "@id": organization["@id"] },
            },
            {
                "@type": "WebApplication",
                "@id": `${SITE_URL}/#raisegpt`,
                name: "raiseGPT",
                url: RAISE_GPT_URL,
                description:
                    locale === "en"
                        ? "The raise decision process as an AI assistant in the browser, no app store needed."
                        : "Der raise-Entscheidungsprozess als KI-Assistent direkt im Browser, ohne App-Store.",
                applicationCategory: "LifestyleApplication",
                operatingSystem: "Web",
                publisher: { "@id": organization["@id"] },
                isRelatedTo: { "@id": `${SITE_URL}/#app` },
            },
        ],
    };

    // Escape "<" so the JSON can never close the <script> element early.
    const jsonLd = `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}<\/script>`;
</script>

<svelte:head>
    {@html jsonLd}
</svelte:head>
