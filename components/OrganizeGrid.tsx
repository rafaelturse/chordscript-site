import type { LucideIcon } from "lucide-react";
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
    t: Translate;
};

export function OrganizeGrid({ title, lead, items, t }: OrganizeGridProps) {
    return (
        <section className="mt-16">
            <div className="mx-auto mb-10 max-w-2xl text-center">
                <h2 className="mb-4 text-3xl leading-tight font-bold">{title}</h2>
                <p className="text-lg text-muted">{lead}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
                {items.map(({ id, icon: Icon, chips }) => (
                    <article
                        key={id}
                        className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/50"
                    >
                        <Icon
                            aria-hidden
                            size={150}
                            strokeWidth={1}
                            className="pointer-events-none absolute -end-8 -top-8 text-accent/[0.07]"
                        />
                        <span className="relative mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/30">
                            <Icon aria-hidden size={28} strokeWidth={1.75} />
                        </span>
                        <h3 className="relative mb-2 text-xl font-bold">{t(`home.${id}Title`)}</h3>
                        <p className="relative mb-5 leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                        <ul className="relative flex flex-wrap gap-2">
                            {chips.map(({ id: chip, icon: ChipIcon }) => (
                                <li
                                    key={chip}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-sm"
                                >
                                    <ChipIcon aria-hidden size={15} className="text-accent" />
                                    {t(`chip.${chip}`)}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
