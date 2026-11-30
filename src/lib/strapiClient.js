// Static replacement for the original Strapi-axios client.
//
// Reads pre-snapshotted JSON from src/lib/content/ (committed in the repo,
// produced by `npm run refresh-content` -> scripts/snapshot-strapi.mjs).
//
// All getters are synchronous on purpose: the site is prerendered, and
// SvelteKit renders components synchronously at build time. Content assigned
// in a `.then()` callback would arrive after the HTML is written, leaving the
// prerendered page (what crawlers see) empty.
//
// Media URLs in the snapshotted JSON have already been rewritten to
// `/strapi-media/...` (served from `static/`), so `getStrapiBaseUrl()` now
// returns the base path — `getStrapiBaseUrl() + entry.url` resolves to a
// local path.

import { base } from "$app/paths";
import { getLocale } from "./locale";

const modules = import.meta.glob("./content/*.json", {
    eager: true,
    import: "default",
});

const content = {};
for (const [path, mod] of Object.entries(modules)) {
    const name = path.replace(/^\.\/content\//, "").replace(/\.json$/, "");
    content[name] = mod;
}

function get(key, withLocale = true) {
    if (!withLocale) {
        const data = content[key];
        if (!data) console.warn(`[strapiClient] missing content: ${key}`);
        return structuredClone(data ?? { data: null, meta: {} });
    }
    const locale = getLocale();
    const localizedKey = `${key}.${locale}`;
    const data = content[localizedKey] ?? content[`${key}.de`];
    if (!data)
        console.warn(`[strapiClient] missing content: ${localizedKey}`);
    return structuredClone(data ?? { data: null, meta: {} });
}

export function getStrapiBaseUrl() {
    return base;
}

export const getLogo = () => get("logo", false);
export const getPageHeadline = () => get("page-headline");
export const getCarousel = () => get("carousel");
export const getRichtext = () => get("richtext");
export const getRegistrationComponent = () => get("registration");
export const getPrivacyPolicy = () => get("privacy-policy");
export const getBugReport = () => get("bug-report");
export const getRegistrationConfirmation = () => get("registration-confirmation");
export const getImprint = () => get("impressum");
export const getLegal = () => get("legal");
export const getVideo = () => get("video");
export const getBetaAgreement = () => get("beta-agreement");
export const getHeadInsertion = () => get("head-insertion", false);

export function getTopBarData() {
    const res = get("topbar");
    const data = res.data;
    const navigationLinks = [
        { id: "start", label: data.mobileNavStart },
        { id: "schritt-fuer-schritt", label: data.mobileNavSteps },
        { id: "beispiele", label: data.mobileNavExample },
        { id: "multiplayer", label: data.mobileNavMultiplayer },
        { id: "tester-registration", label: data.mobileNavTesterRegistration },
        { id: "raisegpt", label: "raiseGPT" },
        { id: "bugreport", label: data.mobileNavBugReport },
    ];
    return {
        testerRegistrationButtonText: data.testerRegistrationButtonText,
        mobileMenueButtonCloseText: data.mobileMenueButtonCloseText,
        bugReportButtonText: data.bugReportButtonText,
        navigationLinks,
    };
}

export function getTeaserData() {
    const res = get("teaser");
    return {
        headLineQuote: res.data.headLineQuote,
        headlineCited: res.data.headlineCited,
        subText: res.data.subText,
        teaserImageSrc: getStrapiBaseUrl() + (res.data.teaserImage?.url ?? ""),
    };
}

export function getMultiPlayerData() {
    const res = get("multiplayer");
    return {
        bigCirlceText: res.data.bigCirlceText,
        cirlcleLeftDown: res.data.cirlcleLeftDown,
        cirlcleRightUp: res.data.cirlcleRightUp,
        mobileHeadline: res.data.mobileHeadline,
        mobileSubText: res.data.mobileSubText,
        mobileUnderCirlcle: res.data.mobileUnderCirlcle,
        multiplayerAnimationUrl: !res.data.multiplayerAnimation?.url
            ? null
            : getStrapiBaseUrl() + res.data.multiplayerAnimation?.url,
    };
}

export function getFooterData() {
    const res = get("footer");
    return {
        slogan: res.data.slogan,
        legalLinkText: res.data.legalLinkText,
        imprintLinkText: res.data.imprintLinkText,
        privacyLinkText: res.data.privacyLinkText,
        betaLinkText: res.data.betaLinkText,
        logo: getStrapiBaseUrl() + (res.data.logo?.url ?? ""),
    };
}

export function getInfoSteps() {
    const res = get("info-steps");
    const infoSteps = res.data.map((d) => ({
        title: d.title,
        icon: getStrapiBaseUrl() + (d.icon?.url ?? ""),
        text: d.text,
        sortOrder: d.sortOrder,
    }));
    return { infoSteps };
}

export function getInfoStepSectionData() {
    const res = get("info-steps-section");
    return {
        headlineMobile: res.data.headlineMobile,
        desktopHeadline: res.data.desktopHeadline,
        desktopSubHeading: res.data.desktopSubHeading,
        arrowDownImage:
            getStrapiBaseUrl() + (res.data.arrowDownImage?.url ?? ""),
        arrowUpImage:
            getStrapiBaseUrl() + (res.data.arrowUpImage?.url ?? ""),
        phoneImage: getStrapiBaseUrl() + (res.data.phoneImage?.url ?? ""),
        phoneScreenAnimation: !res.data.phoneScreenAnimation?.url
            ? null
            : getStrapiBaseUrl() + res.data.phoneScreenAnimation?.url,
    };
}
