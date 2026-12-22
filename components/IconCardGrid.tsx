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
};

export function IconCardGrid({ items, t }: IconCardGridProps) {
    return (
        <div className="grid gap-5 sm:grid-cols-2">
            {items.map(({ id, icon }, index) => (
                <div key={id} className={items.length % 2 === 1 && index === items.length - 1 ? "sm:col-span-2" : undefined}>
                    <FeatureCard icon={icon} title={t(`home.${id}Title`)} text={t(`home.${id}Text`)} />
                </div>
            ))}
        </div>
    );
}
