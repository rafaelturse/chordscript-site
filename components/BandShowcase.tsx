import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { DeviceFrame } from "@/components/devices/DeviceFrame";
import { SCREENS, type Screen } from "@/components/devices/screens";
import type { Translate } from "@/lib/i18n";

const ITEM_PHONES: Record<string, Screen> = {
    harmony: SCREENS.chordsPhone,
    melody: SCREENS.scorePhone,
};

const BAND_PAGES = ["/screens/band-page-1.webp", "/screens/band-page-2.webp", "/screens/band-page-1.webp"];

export type BandItem = {
    id: string;
    icon: LucideIcon;
};

type BandShowcaseProps = {
    items: BandItem[];
    highlight: BandItem;
    t: Translate;
};

export function BandShowcase({ items, highlight, t }: BandShowcaseProps) {
    const HighlightIcon = highlight.icon;

    return (
        <section className="mx-[calc(50%-50vw)] overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,color-mix(in_oklab,var(--color-accent)_20%,transparent),transparent_60%)] pt-10 pb-12">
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
                    <div className="relative">
                        <DeviceFrame
                            kind="tablet"
                            screen={SCREENS.score}
                            className="absolute top-[-6%] left-[5%] w-[30%] -rotate-3"
                        >
                            <div className="band-pages flex h-full w-[300%]">
                                {BAND_PAGES.map((src, index) => (
                                    <img
                                        key={index}
                                        src={src}
                                        width={1032}
                                        height={1376}
                                        alt=""
                                        loading="lazy"
                                        className="block h-full w-1/3 object-cover"
                                    />
                                ))}
                            </div>
                        </DeviceFrame>
                        <DeviceFrame
                            kind="tablet"
                            screen={SCREENS.score}
                            className="absolute top-[-1.5%] left-[71.5%] w-[13%] rotate-[0.5deg]"
                        >
                            <div className="band-pages flex h-full w-[300%]">
                                {BAND_PAGES.map((src, index) => (
                                    <img
                                        key={index}
                                        src={src}
                                        width={1032}
                                        height={1376}
                                        alt=""
                                        loading="lazy"
                                        className="block h-full w-1/3 object-cover"
                                    />
                                ))}
                            </div>
                        </DeviceFrame>
                        <Image
                            src="/band.webp"
                            alt={t("home.bandImage")}
                            width={1800}
                            height={746}
                            loading="lazy"
                            className="relative h-auto w-full [mask-image:linear-gradient(to_bottom,black_93%,transparent)]"
                        />
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-4">
                        {items.map(({ id, icon: Icon }) => (
                            <div
                                key={id}
                                className="relative min-h-52 overflow-hidden rounded-2xl border border-line bg-surface/80 p-6"
                            >
                                {ITEM_PHONES[id] ? (
                                    <DeviceFrame
                                        kind="phone"
                                        screen={ITEM_PHONES[id]}
                                        className="pointer-events-none absolute top-8 right-6 w-[30%] rotate-[6deg]"
                                    />
                                ) : null}
                                <Icon aria-hidden size={26} className="mb-4 text-accent" />
                                <h3 className="relative mb-2 max-w-[62%] text-xl font-bold">{t(`band.${id}Title`)}</h3>
                                <p className="relative max-w-[62%] leading-relaxed text-muted">{t(`band.${id}Text`)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="relative overflow-hidden rounded-2xl border border-accent/60 bg-gradient-to-br from-accent/30 to-accent/5 p-6 pb-0 shadow-[0_0_60px_-16px_var(--color-accent)] sm:p-8 sm:pb-0">
                        <HighlightIcon aria-hidden size={40} className="mb-4 text-accent" />
                        <h3 className="mb-3 text-3xl font-extrabold">{t(`band.${highlight.id}Title`)}</h3>
                        <p className="text-lg leading-relaxed">{t(`band.${highlight.id}Text`)}</p>
                        <div aria-hidden dir="ltr" className="mt-8 -mb-[46%] px-[6%]">
                            <DeviceFrame kind="tablet" screen={SCREENS.rhythmTablet} className="w-full" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
