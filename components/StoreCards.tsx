import Image from "next/image";
import { Tablet } from "lucide-react";
import { StoreBadge } from "@/components/StoreBadge";
import { DeviceFrame } from "@/components/devices/DeviceFrame";
import { SCREENS } from "@/components/devices/screens";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { STORES } from "@/lib/stores";

type StoreCardsProps = {
  t: Translate;
};

export function StoreCards({ t }: StoreCardsProps) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-bold">{t("stores.title")}</h2>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div
          aria-hidden
          dir="ltr"
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          <div className="absolute inset-y-0 right-0 w-[40%] opacity-45 [mask-image:linear-gradient(to_left,black_35%,transparent)]">
            <DeviceFrame
              kind="tablet"
              screen={SCREENS.score}
              className="absolute -top-36 -right-16 w-[250px] rotate-[-10deg]"
            />
            <DeviceFrame
              kind="phone"
              screen={SCREENS.interfacePhone}
              className="absolute -top-20 right-48 w-[96px] rotate-[8deg]"
            />
          </div>
          <div className="absolute inset-y-0 left-0 w-[40%] opacity-45 [mask-image:linear-gradient(to_right,black_35%,transparent)]">
            <DeviceFrame
              kind="android-tablet"
              screen={SCREENS.song}
              className="absolute -bottom-24 -left-16 w-[250px] rotate-[-10deg]"
            />
            <DeviceFrame
              kind="android-phone"
              screen={SCREENS.songPhone}
              className="absolute -bottom-16 left-48 w-[96px] rotate-[8deg]"
            />
          </div>
        </div>
        <div className="relative">
          <div className="mb-10 flex flex-col items-center gap-3">
            <Image
              src="/icon.png"
              alt=""
              width={88}
              height={88}
              className="rounded-[22px] shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
            />
            <span className="text-3xl font-bold">{SITE.name}</span>
          </div>
          <div className="relative grid gap-12 sm:grid-cols-2">
            <span
              aria-hidden
              className="absolute inset-x-12 top-1/2 h-px bg-line sm:hidden"
            />
            <span
              aria-hidden
              className="absolute inset-y-10 start-1/2 hidden w-px bg-line sm:block"
            />
            {STORES.map((store) => {
              return (
                <div
                  key={store.id}
                  className="flex flex-col items-center gap-8"
                >
                  <div className="flex h-20 flex-col items-center justify-center gap-2">
                    <StoreBadge store={store} t={t} />
                  </div>
                  <div className="grid w-full grid-cols-2 gap-4">
                    {store.devices.map(({ id, icon: Icon, name, os }) => (
                      <div
                        key={id}
                        className="flex flex-col items-center text-center"
                      >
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
                        <span className="text-sm text-muted">
                          {t("compat.requires", { os })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
