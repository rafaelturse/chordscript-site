import Image from "next/image";
import { BandShowcase } from "@/components/BandShowcase";
import { IconCardGrid } from "@/components/IconCardGrid";
import { OrganizeGrid } from "@/components/OrganizeGrid";
import { PedalShowcase } from "@/components/PedalShowcase";
import { PracticeSplit } from "@/components/PracticeSplit";
import { StoreBadges } from "@/components/StoreBadges";
import { StoryBlock } from "@/components/StoryBlock";
import { StoreCards } from "@/components/StoreCards";
import { ToolBand } from "@/components/ToolBand";
import { NoticeList } from "@/components/NoticeList";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import {
    BAND,
    BAND_HIGHLIGHT,
    FRONTS,
    FRONTS_LEAD,
    ORGANIZE,
    PEDAL_CHIPS,
    PEDAL_MODES,
    PRACTICE,
    TOOLS,
} from "@/lib/homeSections";
import { translator } from "@/lib/i18n";
import { SCREENS } from "@/components/devices/screens";
import { STORE_SHOTS } from "@/lib/storeShots";
import { SITE, type LanguageCode } from "@/lib/site";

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
                {SITE.testFlightUrl ? (
                    <a
                        href={SITE.testFlightUrl}
                        className="inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white hover:opacity-90"
                    >
                        {t("home.betaJoin")}
                    </a>
                ) : null}
            </section>
            <section className="mx-[calc(50%-50vw)] px-5">
                <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_1.15fr]">
                    <NoticeList t={t} />
                    <DeviceShowcase />
                </div>
            </section>
            <StoreBadges t={t} />
            <h2 className="mt-12 mb-4 text-2xl font-bold">{t("home.featuresTitle")}</h2>
            <section>
                <IconCardGrid items={FRONTS} lead={FRONTS_LEAD} t={t} />
            </section>
            <StoryBlock
                eyebrow={t("home.storyEyebrow")}
                title={t("home.storyTitle")}
                paragraphs={[t("home.storyText1"), t("home.storyText2")]}
                shots={[STORE_SHOTS.home, STORE_SHOTS.song, STORE_SHOTS.score]}
            />
            <ToolBand title={t("home.toolsTitle")} items={TOOLS} shots={STORE_SHOTS} t={t} />
            <PracticeSplit
                title={t("home.practiceTitle")}
                lead={t("home.practiceLead")}
                items={PRACTICE}
                shots={[STORE_SHOTS.dictionary, STORE_SHOTS.fifths, STORE_SHOTS.scales, STORE_SHOTS.strumming]}
                t={t}
            />
            <StoryBlock
                eyebrow={t("home.missionEyebrow")}
                title={t("home.missionTitle")}
                paragraphs={[t("home.missionText1"), t("home.missionText2")]}
            />
            <PedalShowcase chips={PEDAL_CHIPS} modes={PEDAL_MODES} t={t} />
            <BandShowcase items={BAND} highlight={BAND_HIGHLIGHT} t={t} />
            <OrganizeGrid
                title={t("home.organizeTitle")}
                lead={t("home.organizeLead")}
                items={ORGANIZE}
                shots={{
                    interface: { back: SCREENS.song, front: SCREENS.homeLightPhone, backKind: "tablet" },
                    search: { back: SCREENS.searchResultsTablet, front: SCREENS.searchResultsPhone, backKind: "tablet" },
                    playlists: { back: SCREENS.playlistsDarkTablet, front: SCREENS.playlistsPhone, backKind: "tablet" },
                    backups: { back: SCREENS.localFilesPhone, front: SCREENS.backupsLightPhone, backKind: "phone" },
                    profiles: { back: SCREENS.homeLightPhone, front: SCREENS.interfacePhone, backKind: "phone" },
                }}
                t={t}
            />
            <StoreCards t={t} />
        </>
    );
}
