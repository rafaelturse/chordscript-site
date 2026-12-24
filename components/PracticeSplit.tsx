import type { IconCard } from "@/components/IconCardGrid";
import { ShotDiamond } from "@/components/ShotDiamond";
import type { Translate } from "@/lib/i18n";
import type { StoreShot } from "@/lib/storeShots";

type PracticeSplitProps = {
    title: string;
    lead: string;
    items: IconCard[];
    shots?: [StoreShot, StoreShot, StoreShot, StoreShot];
    t: Translate;
};

export function PracticeSplit({ title, lead, items, shots, t }: PracticeSplitProps) {
    return (
        <section className="mt-16">
            <div className="mb-10 max-w-2xl">
                <h2 className="mb-4 text-3xl leading-tight font-bold">{title}</h2>
                <p className="text-lg text-muted">{lead}</p>
            </div>
            <div className={shots ? "grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12" : ""}>
                {shots ? <ShotDiamond shots={shots} className="mx-auto w-full max-w-xl lg:-ml-6" /> : null}
                <ul className="divide-y divide-line">
                    {items.map(({ id, icon: Icon }) => (
                        <li key={id} className="group flex gap-5 py-6 first:pt-0 last:pb-0">
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/30 transition-shadow group-hover:shadow-[0_0_24px_-4px_var(--color-accent)]">
                                <Icon aria-hidden size={24} />
                            </span>
                            <div>
                                <h3 className="mb-1.5 text-lg font-bold">{t(`home.${id}Title`)}</h3>
                                <p className="leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
