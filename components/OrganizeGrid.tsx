import type { IconCard } from "@/components/IconCardGrid";
import type { Translate } from "@/lib/i18n";

type OrganizeGridProps = {
    title: string;
    lead: string;
    items: IconCard[];
    t: Translate;
};

export function OrganizeGrid({ title, lead, items, t }: OrganizeGridProps) {
    return (
        <section className="mt-16">
            <div className="mx-auto mb-10 max-w-2xl text-center">
                <h2 className="mb-4 text-3xl leading-tight font-bold">{title}</h2>
                <p className="text-lg text-muted">{lead}</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {items.map(({ id, icon: Icon }, index) => (
                    <article key={id} className="relative bg-bg p-7 sm:p-8">
                        <span
                            aria-hidden
                            className="absolute end-6 top-5 text-5xl font-bold text-accent/15 tabular-nums select-none"
                        >
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <Icon aria-hidden size={28} strokeWidth={1.75} className="mb-5 text-accent" />
                        <h3 className="mb-2 text-xl font-bold">{t(`home.${id}Title`)}</h3>
                        <p className="leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
