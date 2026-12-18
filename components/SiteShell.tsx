import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { languageDetectScript } from "@/lib/languageDetect";
import { RTL_LANGUAGES, type LanguageCode, type PageId } from "@/lib/site";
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
    return (
        <>
            <SiteHeader code={code} page={page} />
            <main className="flex-1 py-12">
                <div className="mx-auto max-w-5xl px-5">{children}</div>
            </main>
            <SiteFooter code={code} />
        </>
    );
}
