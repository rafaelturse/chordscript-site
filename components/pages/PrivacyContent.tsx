import { DocSection } from "@/components/DocSection";
import { formatDate, translator } from "@/lib/i18n";
import { SITE, type LanguageCode } from "@/lib/site";

const SECTIONS: [string, string][] = [
    ["privacy.dataTitle", "privacy.dataBody"],
    ["privacy.reportTitle", "privacy.reportBody"],
    ["terms.permissionsTitle", "terms.permissionsBody"],
    ["privacy.driveTitle", "privacy.driveBody"],
    ["terms.thirdTitle", "terms.thirdBody"],
    ["privacy.childrenTitle", "privacy.childrenBody"],
    ["privacy.changesTitle", "privacy.changesBody"],
];

type PrivacyContentProps = {
    code: LanguageCode;
};

export function PrivacyContent({ code }: PrivacyContentProps) {
    const t = translator(code);

    return (
        <article className="max-w-3xl">
            <h1 className="mb-1 text-4xl font-bold">{t("privacy.title")}</h1>
            <p className="mb-6 text-muted">{t("privacy.updated", { date: formatDate(code, SITE.updated) })}</p>
            <p className="leading-relaxed">{t("privacy.intro")}</p>
            {SECTIONS.map(([title, text]) => (
                <DocSection key={title} title={t(title)} text={t(text)} />
            ))}
        </article>
    );
}
