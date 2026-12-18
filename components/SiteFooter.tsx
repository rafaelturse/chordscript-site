import Link from "next/link";
import { translator } from "@/lib/i18n";
import { SITE, pageHref, type LanguageCode } from "@/lib/site";

type SiteFooterProps = {
    code: LanguageCode;
};

export function SiteFooter({ code }: SiteFooterProps) {
    const t = translator(code);
    const year = new Date(SITE.updated).getUTCFullYear();

    return (
        <footer className="border-t border-line text-sm text-muted">
            <div className="mx-auto flex max-w-5xl flex-wrap gap-4 px-5 pt-5 pb-8">
                <span>
                    © {year} {SITE.name}. {t("footer.rights")}
                </span>
                <span className="ms-auto flex gap-4">
                    <Link href={pageHref(code, "privacy")} className="underline hover:text-ink">
                        {t("nav.privacy")}
                    </Link>
                    <Link href={pageHref(code, "support")} className="underline hover:text-ink">
                        {t("nav.support")}
                    </Link>
                </span>
            </div>
        </footer>
    );
}
