import Image from "next/image";
import Link from "next/link";
import { LanguageMenu } from "@/components/LanguageMenu";
import { translator } from "@/lib/i18n";
import { PAGES, SITE, pageHref, type LanguageCode, type PageId } from "@/lib/site";

type SiteHeaderProps = {
    code: LanguageCode;
    page: PageId;
};

export function SiteHeader({ code, page }: SiteHeaderProps) {
    const t = translator(code);

    return (
        <header className="border-b border-line">
            <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center gap-4 px-5 py-3">
                <Link href={pageHref(code, "home")} className="flex items-center gap-2.5 text-lg font-bold text-ink">
                    <Image src="/icon.png" alt="" width={32} height={32} className="rounded-lg" />
                    {SITE.name}
                </Link>
                <nav aria-label={SITE.name} className="ms-auto flex flex-wrap items-center gap-4">
                    {PAGES.map((item) => (
                        <Link
                            key={item.id}
                            href={pageHref(code, item.id)}
                            aria-current={item.id === page ? "page" : undefined}
                            className={item.id === page ? "font-semibold text-ink" : "text-muted hover:text-ink"}
                        >
                            {t(`nav.${item.id}`)}
                        </Link>
                    ))}
                    <LanguageMenu code={code} page={page} label={t("nav.language")} />
                </nav>
            </div>
        </header>
    );
}
