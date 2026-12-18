import type { IconCard } from "@/components/IconCardGrid";
import type { Translate } from "@/lib/i18n";

type ToolBandProps = {
    title: string;
    items: IconCard[];
    t: Translate;
};

export function ToolBand({ title, items, t }: ToolBandProps) {
    return (
        <section className="mx-[calc(50%-50vw)] mt-16 border-y border-line bg-surface py-14">
            <div className="mx-auto max-w-5xl px-5">
                <h2 className="mb-10 text-center text-3xl font-bold">{title}</h2>
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map(({ id, icon: Icon }) => (
                        <article key={id} className="group flex flex-col items-center text-center">
                            <span className="mb-5 flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/30 transition-shadow group-hover:shadow-[0_0_28px_-4px_var(--color-accent)]">
                                <Icon aria-hidden size={36} strokeWidth={1.75} />
                            </span>
                            <h3 className="mb-2 text-lg font-bold">{t(`home.${id}Title`)}</h3>
                            <p className="text-sm leading-relaxed text-muted">{t(`home.${id}Text`)}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
