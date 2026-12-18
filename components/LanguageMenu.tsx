import { Languages } from "lucide-react";
import { DismissibleDetails } from "@/components/DismissibleDetails";
import { languageName } from "@/lib/i18n";
import { LANGUAGE_CODES, LANGUAGE_FLAGS, pageHref, type LanguageCode, type PageId } from "@/lib/site";

type LanguageMenuProps = {
    code: LanguageCode;
    page: PageId;
    label: string;
};

export function LanguageMenu({ code, page, label }: LanguageMenuProps) {
    return (
        <DismissibleDetails className="relative">
            <summary
                aria-label={label}
                className="flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-line px-3 py-1 text-muted hover:text-ink [&::-webkit-details-marker]:hidden"
            >
                <Languages aria-hidden size={16} />
                {languageName(code)}
            </summary>
            <ul className="absolute end-0 top-full z-10 mt-2 w-80 columns-2 rounded-xl border border-line bg-surface p-2 shadow-xl">
                {LANGUAGE_CODES.map((item) => (
                    <li key={item}>
                        <a
                            href={pageHref(item, page)}
                            hrefLang={item}
                            data-lang-choice={item}
                            lang={item}
                            aria-current={item === code ? "true" : undefined}
                            className={`flex items-center gap-2 rounded-md px-2 py-1 hover:bg-bg ${item === code ? "font-bold text-accent" : "text-ink"}`}
                        >
                            <span aria-hidden>{LANGUAGE_FLAGS[item]}</span>
                            {languageName(item)}
                        </a>
                    </li>
                ))}
            </ul>
        </DismissibleDetails>
    );
}
