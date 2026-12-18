import Image from "next/image";
import { Card } from "@/components/Card";
import { translator } from "@/lib/i18n";
import { SITE, type LanguageCode } from "@/lib/site";

const HIGHLIGHTS = ["offline", "noAds", "noServers"];

const FEATURES = ["library", "playlists", "transpose", "autoScroll", "diagrams", "tuner", "metronome", "fifths", "media"];

type HomeContentProps = {
    code: LanguageCode;
};

export function HomeContent({ code }: HomeContentProps) {
    const t = translator(code);

    return (
        <>
            <section className="pt-6 pb-12 text-center">
                <Image
                    src="/icon.png"
                    alt=""
                    width={112}
                    height={112}
                    className="mx-auto rounded-[26px] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
                />
                <h1 className="mt-5 mb-2 text-5xl font-bold">{SITE.name}</h1>
                <p className="mb-5 text-xl text-muted">{t("onboarding.welcomeText")}</p>
                <p className="font-semibold">{t("home.beta")}</p>
                {SITE.testFlightUrl ? (
                    <a
                        href={SITE.testFlightUrl}
                        className="mt-4 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white hover:opacity-90"
                    >
                        {t("home.betaJoin")}
                    </a>
                ) : (
                    <p className="mt-4 text-muted">{t("home.betaSoon")}</p>
                )}
            </section>
            <section className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
                {HIGHLIGHTS.map((id) => (
                    <Card key={id} title={t(`onboarding.${id}Title`)} text={t(`onboarding.${id}Text`)} />
                ))}
            </section>
            <h2 className="mt-12 mb-4 text-2xl font-bold">{t("home.featuresTitle")}</h2>
            <section className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
                {FEATURES.map((id) => (
                    <Card key={id} title={t(`aboutFeatures.${id}.title`)} text={t(`aboutFeatures.${id}.description`)} />
                ))}
            </section>
        </>
    );
}
