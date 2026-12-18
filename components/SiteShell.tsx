import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { analyticsHeadScript } from "@/lib/analytics";
import { translator } from "@/lib/i18n";
import { languageDetectScript } from "@/lib/languageDetect";
import { RTL_LANGUAGES, pageHref, type LanguageCode, type PageId } from "@/lib/site";
import "@/app/globals.css";

type SiteShellProps = {
    code: LanguageCode;
    children: ReactNode;
};

export function SiteShell({ code, children }: SiteShellProps) {
    return (
        <html lang={code} dir={RTL_LANGUAGES.includes(code) ? "rtl" : "ltr"}>
            <head>
                <script dangerouslySetInnerHTML={{ __html: languageDetectScript() }} />
                <script dangerouslySetInnerHTML={{ __html: analyticsHeadScript() }} />
            </head>
            <body className="flex min-h-screen flex-col overflow-x-clip bg-bg font-sans text-ink antialiased">{children}</body>
        </html>
    );
}

type PageFrameProps = {
    code: LanguageCode;
    page: PageId;
    children: ReactNode;
};

export function PageFrame({ code, page, children }: PageFrameProps) {
    const t = translator(code);
    return (
        <>
            <SiteHeader code={code} page={page} />
            <main className="flex-1 py-12">
                <div className="mx-auto max-w-5xl px-5">{children}</div>
            </main>
            <SiteFooter code={code} />
            <ScrollReveal />
            <ConsentBanner
                text={t("consent.text")}
                accept={t("consent.accept")}
                decline={t("consent.decline")}
                privacyLabel={t("nav.privacy")}
                privacyHref={pageHref(code, "privacy")}
            />
        </>
    );
}
