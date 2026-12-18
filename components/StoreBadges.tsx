import { StoreBadge } from "@/components/StoreBadge";
import type { Translate } from "@/lib/i18n";
import { STORES } from "@/lib/stores";

type StoreBadgesProps = {
    t: Translate;
};

export function StoreBadges({ t }: StoreBadgesProps) {
    return (
        <section className="mt-[54px] flex flex-wrap items-start justify-center gap-6">
            {STORES.map((store) => (
                <StoreBadge key={store.id} store={store} t={t} />
            ))}
        </section>
    );
}
