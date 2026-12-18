import Image from "next/image";
import { Smartphone, Tablet, type LucideIcon } from "lucide-react";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type Store = {
  id: string;
  name: string;
  badge: string;
  width: number;
  height: number;
  url: string;
};

type Device = {
  id: string;
  icon: LucideIcon;
  name: string;
  os: string;
};

const STORES: Store[] = [
  {
    id: "app-store",
    name: "App Store",
    badge: "/badge-app-store.svg",
    width: 150,
    height: 50,
    url: SITE.appStoreUrl,
  },
  {
    id: "google-play",
    name: "Google Play",
    badge: "/badge-google-play.svg",
    width: 169,
    height: 50,
    url: SITE.googlePlayUrl,
  },
];

const DEVICES: Device[] = [
  { id: "iphone", icon: Smartphone, name: "iPhone", os: "iOS 16.4" },
  { id: "ipad", icon: Tablet, name: "iPad", os: "iPadOS 16.4" },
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
];

type StoreCardsProps = {
  t: Translate;
};

export function StoreCards({ t }: StoreCardsProps) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-bold">{t("stores.title")}</h2>
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-center gap-8">
          {STORES.map((store) => {
            const badge = (
              <Image
                src={store.badge}
                alt={store.name}
                width={store.width}
                height={store.height}
              />
            );

            return store.url ? (
              <a
                key={store.id}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-85"
              >
                {badge}
              </a>
            ) : (
              <div key={store.id} className="flex flex-col items-center gap-2">
                <span className="opacity-60">{badge}</span>
                <span className="text-xs font-semibold tracking-wide text-accent uppercase">
                  {t("stores.soon")}
                </span>
              </div>
            );
          })}
        </div>
        <h3 className="mt-10 mb-6 text-center text-lg font-semibold">
          {t("compat.title")}
        </h3>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {DEVICES.map(({ id, icon: Icon, name, os }) => (
            <div key={id} className="flex flex-col items-center text-center">
              <Icon
                aria-hidden
                size={id.endsWith("tablet") || id === "ipad" ? 44 : 40}
                strokeWidth={1.5}
                className="mb-3 text-accent"
              />
              <span className="font-semibold">
                {name.startsWith("compat.") ? t(name) : name}
              </span>
              <span className="text-sm text-muted">
                {t("compat.requires", { os })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
