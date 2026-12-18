import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type AboutCardProps = {
    t: Translate;
};

export function AboutCard({ t }: AboutCardProps) {
    return (
        <section className="mb-12">
            <h2 className="mb-4 text-center text-xl font-bold">{t("about.title")}</h2>
            <div className="flex flex-col items-center gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="relative shrink-0">
                    <span aria-hidden className="absolute -inset-2 rotate-3 rounded-3xl bg-accent/25 blur-[2px]" />
                    <Image
                        src="/rafael-turse.jpg"
                        alt={SITE.ownerName}
                        width={160}
                        height={240}
                        className="relative h-60 w-40 rounded-3xl object-cover contrast-125 grayscale ring-1 ring-accent/40"
                    />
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
