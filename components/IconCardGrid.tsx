import type { LucideIcon } from "lucide-react";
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
        <div className="grid gap-4 sm:grid-cols-2">
            {items.map(({ id, icon: Icon }) => (
                <article key={id} className="rounded-2xl border border-line bg-surface p-6">
                    <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                        <Icon aria-hidden size={26} />
                    </span>
                    <h3 className="mb-2 text-xl font-bold">{t(`home.${id}Title`)}</h3>
                    <p className="leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                </article>
            ))}
        </div>
    );
}
