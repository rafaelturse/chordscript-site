import {
    Baby,
    CalendarDays,
    Cloud,
    ExternalLink,
    Globe,
    KeyRound,
    RefreshCw,
    Send,
    ShieldCheck,
    Smartphone,
    type LucideIcon,
} from "lucide-react";
import { formatDate, translator } from "@/lib/i18n";
import { SITE, type LanguageCode } from "@/lib/site";

type PrivacySection = {
    icon: LucideIcon;
    title: string;
    text: string;
    highlight?: boolean;
};

const SECTIONS: PrivacySection[] = [
    { icon: Smartphone, title: "privacy.dataTitle", text: "privacy.dataBody", highlight: true },
    { icon: Send, title: "privacy.reportTitle", text: "privacy.reportBody" },
    { icon: KeyRound, title: "terms.permissionsTitle", text: "terms.permissionsBody" },
    { icon: Cloud, title: "privacy.driveTitle", text: "privacy.driveBody" },
    { icon: ExternalLink, title: "terms.thirdTitle", text: "terms.thirdBody" },
    { icon: Globe, title: "privacy.siteTitle", text: "privacy.siteBody" },
    { icon: Baby, title: "privacy.childrenTitle", text: "privacy.childrenBody" },
    { icon: RefreshCw, title: "privacy.changesTitle", text: "privacy.changesBody" },
];

type PrivacyContentProps = {
    code: LanguageCode;
};

export function PrivacyContent({ code }: PrivacyContentProps) {
    const t = translator(code);

    return (
        <article className="mx-auto max-w-3xl">
            <header className="mb-10 text-center">
                <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30">
                    <ShieldCheck aria-hidden size={40} strokeWidth={1.75} />
                </span>
                <h1 className="mb-3 text-4xl font-bold sm:text-5xl">{t("privacy.title")}</h1>
                <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-muted">
                    <CalendarDays aria-hidden size={16} />
                    {t("privacy.updated", { date: formatDate(code, SITE.updated) })}
                </p>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t("privacy.intro")}</p>
            </header>
            <div className="space-y-4">
                {SECTIONS.map(({ icon: Icon, title, text, highlight }) => (
                    <section
                        key={title}
                        className={`flex gap-5 rounded-2xl border p-6 ${
                            highlight ? "border-accent/40 bg-accent/10" : "border-line bg-surface"
                        }`}
                    >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                            <Icon aria-hidden size={22} />
                        </span>
                        <div>
                            <h2 className="mb-2 text-lg font-bold">{t(title)}</h2>
                            <p className="leading-relaxed text-muted">{t(text)}</p>
                        </div>
                    </section>
                ))}
            </div>
        </article>
    );
}
