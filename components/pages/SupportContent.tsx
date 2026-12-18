import {
    Footprints,
    Ban,
    ChevronDown,
    HardDrive,
    LifeBuoy,
    Lock,
    Mail,
    MessageSquareHeart,
    Send,
    Trash2,
    Wallet,
    WifiOff,
    type LucideIcon,
} from "lucide-react";
import { AboutCard } from "@/components/AboutCard";
import { ContactCard } from "@/components/ContactCard";
import { InstagramIcon } from "@/components/InstagramIcon";
import { LinkedinIcon } from "@/components/LinkedinIcon";
import { translator } from "@/lib/i18n";
import { SITE, type LanguageCode } from "@/lib/site";

const FAQ: { id: string; icon: LucideIcon }[] = [
    { id: "ads", icon: Ban },
    { id: "payment", icon: Wallet },
    { id: "offline", icon: WifiOff },
    { id: "privacy", icon: Lock },
    { id: "pedals", icon: Footprints },
    { id: "feedback", icon: MessageSquareHeart },
    { id: "storage", icon: HardDrive },
    { id: "delete", icon: Trash2 },
    { id: "report", icon: Send },
];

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
        <article className="mx-auto max-w-3xl">
            <header className="mb-10 text-center">
                <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30">
                    <LifeBuoy aria-hidden size={40} strokeWidth={1.75} />
                </span>
                <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{t("support.title")}</h1>
                <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">{t("support.intro")}</p>
            </header>
            <AboutCard t={t} />
            <h2 className="mb-4 text-start text-xl font-bold">{t("support.contactTitle")}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                {SITE.contactEmail ? (
                    <ContactCard
                        href={`mailto:${SITE.contactEmail}`}
                        icon={<Mail aria-hidden size={22} />}
                        label={t("support.email")}
                        value={SITE.contactEmail}
                    />
                ) : null}
                <ContactCard
                    href={SITE.instagramUrl}
                    icon={<InstagramIcon size={22} />}
                    label="Instagram"
                    value={SITE.instagramHandle}
                    external
                />
                <ContactCard
                    href={SITE.linkedinUrl}
                    icon={<LinkedinIcon size={22} />}
                    label="LinkedIn"
                    value={SITE.linkedinHandle}
                    external
                />
            </div>
            <h2 className="mt-12 mb-4 text-center text-xl font-bold capitalize">{t("support.faqTitle")}</h2>
            <div className="space-y-3">
                {FAQ.map(({ id, icon: Icon }) => (
                    <details
                        key={id}
                        className="group rounded-2xl border border-line bg-surface transition-colors open:border-accent/40"
                    >
                        <summary className="flex cursor-pointer items-center gap-4 p-5">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                                <Icon aria-hidden size={20} />
                            </span>
                            <span className="flex-1 font-semibold">{t(`support.${id}Q`)}</span>
                            <ChevronDown
                                aria-hidden
                                size={20}
                                className="shrink-0 text-muted transition-transform group-open:rotate-180"
                            />
                        </summary>
                        <p className="px-5 pb-5 ps-[4.75rem] leading-relaxed text-muted">
                            {answers[id] ?? t(`support.${id}A`)}
                        </p>
                    </details>
                ))}
            </div>
        </article>
    );
}
