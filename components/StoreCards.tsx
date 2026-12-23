import Image from "next/image";
import { StoreBadge } from "@/components/StoreBadge";
import { DeviceFrame } from "@/components/devices/DeviceFrame";
import { SCREENS, type Screen } from "@/components/devices/screens";
import type { Translate } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { STORES } from "@/lib/stores";

const DEVICE_LOOK: Record<
  string,
  {
    kind: "phone" | "tablet" | "android-phone" | "android-tablet";
    screen: Screen;
    width: string;
  }
> = {
  iphone: { kind: "phone", screen: SCREENS.interfacePhone, width: "w-[66px]" },
  ipad: { kind: "tablet", screen: SCREENS.song, width: "w-[108px]" },
  "android-phone": {
    kind: "android-phone",
    screen: SCREENS.songPhone,
    width: "w-[66px]",
  },
  "android-tablet": {
    kind: "android-tablet",
    screen: SCREENS.score,
    width: "w-[108px]",
  },
};

type StoreCardsProps = {
  t: Translate;
};

export function StoreCards({ t }: StoreCardsProps) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-bold">{t("stores.title")}</h2>
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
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
              <div key={store.id} className="flex flex-col items-center gap-8">
                <div className="flex h-20 flex-col items-center justify-center gap-2">
                  <StoreBadge store={store} t={t} />
                </div>
                <div className="grid w-full grid-cols-2 gap-4">
                  {store.devices.map(({ id, name, os }) => (
                    <div
                      key={id}
                      className="flex flex-col items-center text-center"
                    >
                      <span
                        aria-hidden
                        className="mb-4 flex h-[150px] items-end"
                      >
                        <DeviceFrame
                          kind={DEVICE_LOOK[id].kind}
                          screen={DEVICE_LOOK[id].screen}
                          className={DEVICE_LOOK[id].width}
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
    </section>
  );
}
