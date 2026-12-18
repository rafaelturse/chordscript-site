import Image from "next/image";
import type { Translate } from "@/lib/i18n";
import type { Store } from "@/lib/stores";

type StoreBadgeProps = {
    store: Store;
    t: Translate;
};

export function StoreBadge({ store, t }: StoreBadgeProps) {
    const badge = <Image src={store.badge} alt={store.name} width={store.width} height={store.height} />;

    if (store.url) {
        return (
            <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-85"
            >
                {badge}
            </a>
        );
    }

    return (
        <span className="flex flex-col items-center gap-2">
            {badge}
            <span className="text-xs font-semibold tracking-wide text-accent uppercase">{t("stores.soon")}</span>
        </span>
    );
}
