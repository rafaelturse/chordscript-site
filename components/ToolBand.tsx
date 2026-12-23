import type { IconCard } from "@/components/IconCardGrid";
import type { Translate } from "@/lib/i18n";
import type { StoreShot } from "@/lib/storeShots";

type ToolBandProps = {
    title: string;
    items: IconCard[];
    shots?: Record<string, StoreShot>;
    t: Translate;
};

export function ToolBand({ title, items, shots, t }: ToolBandProps) {
    return (
        <section className="mx-[calc(50%-50vw)] mt-16 border-y border-line bg-surface py-14">
            <div className="mx-auto max-w-5xl px-5">
                <h2 className="mb-10 text-center text-3xl font-bold">{title}</h2>
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map(({ id, icon: Icon }) => (
                        <article key={id} className="group flex flex-col items-center text-center">
                            {shots?.[id] ? (
                                <img
                                    src={shots[id].src}
                                    width={shots[id].width}
                                    height={shots[id].height}
                                    alt=""
                                    aria-hidden
                                    loading="lazy"
                                    className="mb-[-2.25rem] h-auto w-full max-w-[240px] drop-shadow-[0_20px_26px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1.5"
                                />
                            ) : null}
                            <span className="relative mb-5 flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/30 transition-shadow group-hover:shadow-[0_0_28px_-4px_var(--color-accent)]">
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
