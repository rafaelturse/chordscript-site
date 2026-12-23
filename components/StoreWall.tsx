import { SCREENS, type Screen } from "@/components/devices/screens";

type WallItem = { screen: Screen; tablet: boolean };

const tablet = (screen: Screen): WallItem => ({ screen, tablet: true });
const phone = (screen: Screen): WallItem => ({ screen, tablet: false });

const ROWS: WallItem[][] = [
    [
        tablet(SCREENS.score),
        phone(SCREENS.homeLightPhone),
        tablet(SCREENS.interfaceTablet),
        phone(SCREENS.chordsPhone),
        tablet(SCREENS.rhythmTablet),
        phone(SCREENS.playlistsPhone),
    ],
    [
        phone(SCREENS.scorePhone),
        tablet(SCREENS.dictionaryTablet),
        phone(SCREENS.searchPhone),
        tablet(SCREENS.song),
        phone(SCREENS.home),
        tablet(SCREENS.playlistsTablet),
    ],
    [
        tablet(SCREENS.homeTablet),
        phone(SCREENS.backupsLightPhone),
        tablet(SCREENS.searchTablet),
        phone(SCREENS.songPhone),
        tablet(SCREENS.score),
        phone(SCREENS.settingsPhone),
    ],
    [
        phone(SCREENS.interfacePhone),
        tablet(SCREENS.rhythmTablet),
        phone(SCREENS.chordsPhone),
        tablet(SCREENS.dictionaryTablet),
        phone(SCREENS.homeLightPhone),
        tablet(SCREENS.song),
    ],
];

function Tile({ screen, tablet: isTablet }: WallItem) {
    return (
        <div
            className={`shrink-0 bg-[#0c0c0e] shadow-[0_0_0_1px_#9ea3ab,0_24px_40px_-20px_rgba(0,0,0,0.7)] ${
                isTablet ? "w-[150px] rounded-[14px] p-[5px]" : "w-[92px] rounded-[18px] p-[4px]"
            }`}
        >
            <img
                src={screen.src}
                width={screen.width}
                height={screen.height}
                alt=""
                loading="eager"
                className={`block h-auto w-full ${isTablet ? "rounded-[9px]" : "rounded-[14px]"}`}
            />
        </div>
    );
}

export function StoreWall() {
    return (
        <div
            aria-hidden
            dir="ltr"
            className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_62%_66%_at_50%_48%,transparent_38%,black_100%)] [perspective:1400px]"
        >
            <div className="absolute top-1/2 left-1/2 flex w-[2400px] [transform:translate(-50%,-50%)_rotateX(38deg)_rotateZ(-16deg)] flex-col gap-6 opacity-45">
                {ROWS.map((row, index) => (
                    <div
                        key={index}
                        className={`store-wall-row flex w-max items-end gap-6 ${index % 2 ? "store-wall-reverse" : ""}`}
                    >
                        {[...row, ...row, ...row, ...row].map((item, at) => (
                            <Tile key={at} {...item} />
                        ))}
                    </div>
                ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
        </div>
    );
}
