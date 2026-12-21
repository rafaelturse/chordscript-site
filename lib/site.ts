export const SITE = {
    name: "ChordScript",
    domain: "chordscript.app",
    contactEmail: "chordscript.admin@gmail.com",
    instagramUrl: "https://www.instagram.com/chordscript/",
    instagramHandle: "@chordscript",
    linkedinUrl: "https://www.linkedin.com/in/rafaelturse/?locale=en_US",
    linkedinHandle: "in/rafaelturse",
    ownerName: "Rafael Turse",
    websiteUrl: "https://rafaelturse.com",
    websiteLabel: "rafaelturse.com",
    testFlightUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    updated: "2026-12-18",
};

export const LANGUAGE_CODES = [
    "en",
    "pt-BR",
    "es",
    "fr",
    "it",
    "de",
    "nl",
    "pl",
    "ro",
    "sv",
    "nb",
    "da",
    "fi",
    "el",
    "ru",
    "uk",
    "he",
    "ja",
    "ko",
    "zh",
    "tl",
] as const;

export type LanguageCode = (typeof LANGUAGE_CODES)[number];

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const RTL_LANGUAGES: LanguageCode[] = ["he"];

export type PageId = "home" | "privacy" | "support";

export const PAGES: { id: PageId; slug: string }[] = [
    { id: "home", slug: "" },
    { id: "privacy", slug: "privacy/" },
    { id: "support", slug: "support/" },
];

export function languagePath(code: LanguageCode): string {
    return code === DEFAULT_LANGUAGE ? "" : code.toLowerCase();
}

export function languageFromPath(path: string): LanguageCode | null {
    return LANGUAGE_CODES.find((code) => code !== DEFAULT_LANGUAGE && languagePath(code) === path) ?? null;
}

export function pageHref(code: LanguageCode, page: PageId): string {
    const prefix = languagePath(code);
    const slug = PAGES.find((item) => item.id === page)?.slug ?? "";
    return `/${prefix ? `${prefix}/` : ""}${slug}`;
}

export const LANGUAGE_FLAGS: Record<LanguageCode, string> = {
    zh: "🇨🇳",
    da: "🇩🇰",
    de: "🇩🇪",
    en: "🇺🇸",
    es: "🇪🇸",
    fr: "🇫🇷",
    el: "🇬🇷",
    he: "🇮🇱",
    it: "🇮🇹",
    ja: "🇯🇵",
    ko: "🇰🇷",
    nl: "🇳🇱",
    nb: "🇳🇴",
    pl: "🇵🇱",
    "pt-BR": "🇧🇷",
    ro: "🇷🇴",
    ru: "🇷🇺",
    fi: "🇫🇮",
    sv: "🇸🇪",
    tl: "🇵🇭",
    uk: "🇺🇦",
};
