import type { Metadata } from "next";
import { translator } from "@/lib/i18n";
import { DEFAULT_LANGUAGE, LANGUAGE_CODES, SITE, pageHref, type LanguageCode, type PageId } from "@/lib/site";

const TITLE_KEYS: Record<PageId, string | null> = {
    home: null,
    privacy: "privacy.title",
    support: "support.title",
};

export function pageMetadata(code: LanguageCode, page: PageId): Metadata {
    const t = translator(code);
    const titleKey = TITLE_KEYS[page];
    const title = titleKey ? `${t(titleKey)} — ${SITE.name}` : `${SITE.name} — ${t("onboarding.welcomeText")}`;
    const languages = Object.fromEntries(LANGUAGE_CODES.map((item) => [item, pageHref(item, page)]));

    return {
        metadataBase: new URL(`https://${SITE.domain}`),
        title,
        description: t("onboarding.welcomeText"),
        alternates: {
            canonical: pageHref(code, page),
            languages: { ...languages, "x-default": pageHref(DEFAULT_LANGUAGE, page) },
        },
        icons: {
            icon: "/favicon.png",
            apple: "/apple-touch-icon.png",
        },
        openGraph: {
            title,
            description: t("onboarding.welcomeText"),
            siteName: SITE.name,
            images: ["/icon.png"],
        },
    };
}
