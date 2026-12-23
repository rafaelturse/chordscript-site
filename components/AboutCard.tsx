import Image from "next/image";
import { Globe, MapPin, Zap } from "lucide-react";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type AboutCardProps = {
    t: Translate;
};

export function AboutCard({ t }: AboutCardProps) {
    return (
        <section className="mb-12">
            <div className="relative flex flex-col items-center gap-6 rounded-2xl border border-line bg-surface p-6 pt-12 sm:flex-row sm:items-center sm:p-8 sm:pt-12">
                <h2 className="absolute end-4 top-4 text-sm font-semibold tracking-wide text-accent uppercase sm:end-6">
                    {t("about.title")}
                </h2>
                <div className="flex shrink-0 flex-col items-center gap-4">
                    <div className="relative">
                        <span aria-hidden className="absolute -inset-2 rotate-3 rounded-3xl bg-accent/25 blur-[2px]" />
                        <Image
                            src="/rafael-turse.jpg"
                            alt={SITE.ownerName}
                            width={160}
                            height={240}
                            className="relative h-60 w-40 rounded-3xl object-cover contrast-125 grayscale ring-1 ring-accent/40"
                        />
                        <span
                            aria-hidden
                            className="absolute -end-2 -bottom-2 flex size-8 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_16px_-2px_var(--color-accent)] ring-[3px] ring-surface"
                        >
                            <Zap size={16} fill="currentColor" strokeWidth={1.5} />
                        </span>
                    </div>
                    <a
                        href={SITE.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
                    >
                        <Globe aria-hidden size={16} />
                        {SITE.websiteLabel}
                    </a>
                </div>
                <div className="text-center sm:text-start">
                    <h3 className="mb-1 text-2xl font-bold">{SITE.ownerName}</h3>
                    <p className="mb-4 inline-flex items-center gap-1.5 text-sm text-accent">
                        <MapPin aria-hidden size={16} />
                        {t("about.location")}
                    </p>
                    <p className="leading-relaxed text-muted">{t("about.bio")}</p>
                </div>
            </div>
        </section>
    );
}
