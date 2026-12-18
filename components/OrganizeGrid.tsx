import type { LucideIcon } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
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
                {items.map(({ id, icon, chips }) => (
                    <FeatureCard key={id} icon={icon} title={t(`home.${id}Title`)} text={t(`home.${id}Text`)}>
                        <ul className="flex flex-wrap gap-2">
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
                    </FeatureCard>
                ))}
            </div>
        </section>
    );
}
