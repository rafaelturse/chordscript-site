import type { LucideIcon } from "lucide-react";
import { DevicePair, type PairShots } from "@/components/devices/DevicePair";
import type { Translate } from "@/lib/i18n";

export type OrganizeItem = {
    id: string;
    icon: LucideIcon;
    chips: { id: string; icon: LucideIcon }[];
};

type OrganizeGridProps = {
    title: string;
    lead: string;
    items: OrganizeItem[];
    shots?: Record<string, PairShots>;
    t: Translate;
};

export function OrganizeGrid({ title, lead, items, shots, t }: OrganizeGridProps) {
    return (
        <section className="mt-28 sm:mt-36">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <span aria-hidden className="mx-auto mb-8 flex items-center justify-center gap-3">
                    <span className="h-px w-16 bg-gradient-to-r from-transparent to-accent" />
                    <span className="size-2 rotate-45 bg-accent shadow-[0_0_16px_var(--color-accent)]" />
                    <span className="h-px w-16 bg-gradient-to-l from-transparent to-accent" />
                </span>
                <h2 className="mb-6 bg-gradient-to-b from-ink to-ink/60 bg-clip-text text-4xl leading-[1.1] font-extrabold tracking-tight text-transparent sm:text-5xl">
                    {title}
                </h2>
                <p className="mx-auto max-w-2xl text-lg text-muted sm:text-xl">{lead}</p>
            </div>
            <div data-reveal-sides className="space-y-14 sm:space-y-20">
                {items.map(({ id, icon: Icon, chips }, index) => (
                    <article key={id} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                        <div
                            className={`relative flex ${shots?.[id] ? "pt-10 pb-8" : "aspect-[4/3]"} flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent_65%)] p-6 ${index % 2 === 1 ? "md:order-2" : ""}`}
                        >
                            {shots?.[id] ? (
                                <div className="w-[92%]">
                                    <DevicePair {...shots[id]} />
                                </div>
                            ) : null}
                            <span
                                className={`${shots?.[id] ? "hidden " : ""}flex size-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-accent/35 to-accent/5 text-accent shadow-[0_0_48px_-12px_var(--color-accent)] ring-1 ring-accent/40`}
                            >
                                <Icon aria-hidden size={48} strokeWidth={1.5} />
                            </span>
                            <ul className="flex max-w-sm flex-wrap justify-center gap-2">
                                {chips.map(({ id: chip, icon: ChipIcon }) => (
                                    <li
                                        key={chip}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-sm backdrop-blur"
                                    >
                                        <ChipIcon aria-hidden size={15} className="text-accent" />
                                        {t(`chip.${chip}`)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-3 text-2xl font-bold sm:text-3xl">{t(`home.${id}Title`)}</h3>
                            <p className="text-lg leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
