import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import type { Translate } from "@/lib/i18n";

export type BandItem = {
    id: string;
    icon: LucideIcon;
};

type BandShowcaseProps = {
    items: BandItem[];
    highlight: BandItem;
    t: Translate;
};

const NIGHT = {
    "--color-bg": "#090c12",
    "--color-surface": "#121722",
    "--color-ink": "#f2f5f9",
    "--color-muted": "#a4aebd",
    "--color-line": "#263041",
    "--color-accent": "#38bdf8",
} as CSSProperties;

export function BandShowcase({ items, highlight, t }: BandShowcaseProps) {
    const HighlightIcon = highlight.icon;

    return (
        <section
            style={NIGHT}
            className="mx-[calc(50%-50vw)] mt-28 overflow-hidden bg-bg bg-[radial-gradient(ellipse_at_50%_48%,color-mix(in_oklab,var(--color-accent)_26%,transparent),transparent_62%)] py-20 text-ink sm:mt-36 sm:py-24"
        >
            <div className="mx-auto max-w-5xl px-5">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <h2 className="mb-6 text-balance bg-gradient-to-b from-ink to-ink/60 bg-clip-text text-4xl leading-[1.1] font-extrabold tracking-tight text-transparent sm:text-5xl">
                        {t("home.bandTitle")}
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                        {t("home.bandText")}
                    </p>
                </div>
                <div data-reveal-sides className="mb-12">
                    <div>
                        <Image
                            src="/band.webp"
                            alt={t("home.bandImage")}
                            width={1800}
                            height={746}
                            loading="lazy"
                            className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_93%,transparent)]"
                        />
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-4">
                    {items.map(({ id, icon: Icon }) => (
                        <div key={id} className="rounded-2xl border border-line bg-surface/80 p-6">
                            <Icon aria-hidden size={26} className="mb-4 text-accent" />
                            <h3 className="mb-2 text-xl font-bold">{t(`band.${id}Title`)}</h3>
                            <p className="leading-relaxed text-muted">{t(`band.${id}Text`)}</p>
                        </div>
                    ))}
                    <div className="rounded-2xl border border-accent/60 bg-gradient-to-br from-accent/30 to-accent/5 p-6 shadow-[0_0_60px_-16px_var(--color-accent)] sm:p-8 md:col-span-2">
                        <HighlightIcon aria-hidden size={40} className="mb-4 text-accent" />
                        <h3 className="mb-3 text-3xl font-extrabold">{t(`band.${highlight.id}Title`)}</h3>
                        <p className="text-lg leading-relaxed">{t(`band.${highlight.id}Text`)}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
