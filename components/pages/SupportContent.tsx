import { translator } from "@/lib/i18n";
import { SITE, type LanguageCode } from "@/lib/site";

const FAQ = ["feedback", "storage", "delete", "report"];

type SupportContentProps = {
    code: LanguageCode;
};

export function SupportContent({ code }: SupportContentProps) {
    const t = translator(code);
    const answers: Record<string, string> = {
        report: t("support.reportA", {
            section: t("missingChordsReport.section"),
            label: t("missingChordsReport.label"),
        }),
    };

    return (
        <article className="max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold">{t("support.title")}</h1>
            <p className="leading-relaxed">{t("support.intro")}</p>
            <h2 className="mt-8 mb-2 text-xl font-bold">{t("support.contactTitle")}</h2>
            <ul className="list-disc space-y-1 ps-6">
                {SITE.contactEmail ? (
                    <li>
                        {t("support.email")}:{" "}
                        <a href={`mailto:${SITE.contactEmail}`} className="text-accent underline">
                            {SITE.contactEmail}
                        </a>
                    </li>
                ) : null}
                <li>
                    Instagram:{" "}
                    <a href={SITE.instagramUrl} className="text-accent underline">
                        {SITE.instagramHandle}
                    </a>
                </li>
            </ul>
            <h2 className="mt-8 mb-3 text-xl font-bold">{t("support.faqTitle")}</h2>
            <div className="space-y-2.5">
                {FAQ.map((id) => (
                    <details key={id} className="rounded-xl border border-line bg-surface px-4 py-3">
                        <summary className="cursor-pointer font-semibold">{t(`support.${id}Q`)}</summary>
                        <p className="mt-2 text-muted">{answers[id] ?? t(`support.${id}A`)}</p>
                    </details>
                ))}
            </div>
        </article>
    );
}
