import Image from "next/image";
import { Smartphone, Tablet, type LucideIcon } from "lucide-react";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type Device = {
    id: string;
    icon: LucideIcon;
    name: string;
    os: string;
};

type Store = {
    id: string;
    name: string;
    badge: string;
    width: number;
    height: number;
    url: string;
    devices: Device[];
};

const STORES: Store[] = [
    {
        id: "app-store",
        name: "App Store",
        badge: "/badge-app-store.svg",
        width: 150,
        height: 50,
        url: SITE.appStoreUrl,
        devices: [
            { id: "iphone", icon: Smartphone, name: "iPhone", os: "iOS 16.4" },
            { id: "ipad", icon: Tablet, name: "iPad", os: "iPadOS 16.4" },
        ],
    },
    {
        id: "google-play",
        name: "Google Play",
        badge: "/badge-google-play.svg",
        width: 169,
        height: 50,
        url: SITE.googlePlayUrl,
        devices: [
            {
                id: "android-phone",
                icon: Smartphone,
                name: "compat.androidPhone",
                os: "Android 7.0",
            },
            {
                id: "android-tablet",
                icon: Tablet,
                name: "compat.androidTablet",
                os: "Android 7.0",
            },
        ],
    },
];

type StoreCardsProps = {
    t: Translate;
};

export function StoreCards({ t }: StoreCardsProps) {
    return (
        <section className="mt-12">
            <h2 className="mb-4 text-2xl font-bold">{t("stores.title")}</h2>
            <div className="relative grid gap-12 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8">
                <span aria-hidden className="absolute inset-x-12 top-1/2 h-px bg-line sm:hidden" />
                <span aria-hidden className="absolute inset-y-10 start-1/2 hidden w-px bg-line sm:block" />
                {STORES.map((store) => {
                    const badge = (
                        <Image src={store.badge} alt={store.name} width={store.width} height={store.height} />
                    );

                    return (
                        <div key={store.id} className="flex flex-col items-center gap-8">
                            <div className="flex h-20 flex-col items-center justify-center gap-2">
                                {store.url ? (
                                    <a
                                        href={store.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transition-opacity hover:opacity-85"
                                    >
                                        {badge}
                                    </a>
                                ) : (
                                    <>
                                        {badge}
                                        <span className="text-xs font-semibold tracking-wide text-accent uppercase">
                                            {t("stores.soon")}
                                        </span>
                                    </>
                                )}
                            </div>
                            <div className="grid w-full grid-cols-2 gap-4">
                                {store.devices.map(({ id, icon: Icon, name, os }) => (
                                    <div key={id} className="flex flex-col items-center text-center">
                                        <span className="mb-3 flex h-11 items-end">
                                            <Icon
                                                aria-hidden
                                                size={Icon === Tablet ? 44 : 40}
                                                strokeWidth={1.5}
                                                className="text-accent"
                                            />
                                        </span>
                                        <span className="font-semibold">
                                            {name.startsWith("compat.") ? t(name) : name}
                                        </span>
                                        <span className="text-sm text-muted">{t("compat.requires", { os })}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
