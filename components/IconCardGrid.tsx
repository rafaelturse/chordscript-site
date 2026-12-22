import type { LucideIcon } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import type { Translate } from "@/lib/i18n";

export type IconCard = {
    id: string;
    icon: LucideIcon;
};

type IconCardGridProps = {
    items: IconCard[];
    t: Translate;
    lead?: number;
};

export function IconCardGrid({ items, t, lead }: IconCardGridProps) {
    if (lead === undefined) {
        return (
            <div className="grid gap-5 sm:grid-cols-2">
                {items.map(({ id, icon }) => (
                    <FeatureCard key={id} icon={icon} title={t(`home.${id}Title`)} text={t(`home.${id}Text`)} />
                ))}
            </div>
        );
    }

    return (
        <div className="grid gap-5 md:grid-cols-6">
            {items.map(({ id, icon }, index) => (
                <div key={id} className={index < lead ? "flex md:col-span-3" : "flex md:col-span-2"}>
                    <FeatureCard icon={icon} title={t(`home.${id}Title`)} text={t(`home.${id}Text`)} />
                </div>
            ))}
        </div>
    );
}
