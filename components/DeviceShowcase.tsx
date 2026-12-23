type Screen = {
    src: string;
    width: number;
    height: number;
};

const SCORE: Screen = { src: "/device-score.webp", width: 1032, height: 1376 };
const SONG: Screen = { src: "/device-song.webp", width: 1032, height: 1376 };
const HOME: Screen = { src: "/device-home.webp", width: 660, height: 1434 };

const FRAME_EDGE =
    "shadow-[0_0_0_1px_#9ea3ab,0_0_0_2px_#e4e6ea,0_40px_70px_-30px_rgba(0,0,0,0.55),0_18px_30px_-18px_rgba(0,0,0,0.4)]";

function Tablet({ screen, className }: { screen: Screen; className: string }) {
    return (
        <div className={`absolute w-[50cqw] rounded-[3cqw] bg-[#0c0c0e] p-[1.4cqw] ${FRAME_EDGE} ${className}`}>
            <img
                src={screen.src}
                width={screen.width}
                height={screen.height}
                alt=""
                loading="lazy"
                className="block h-auto w-full rounded-[1.7cqw]"
            />
        </div>
    );
}

function Phone({ screen, className }: { screen: Screen; className: string }) {
    return (
        <div className={`absolute w-[19cqw] rounded-[3.2cqw] bg-[#0c0c0e] p-[0.8cqw] ${FRAME_EDGE} ${className}`}>
            <div className="relative">
                <img
                    src={screen.src}
                    width={screen.width}
                    height={screen.height}
                    alt=""
                    loading="lazy"
                    className="block h-auto w-full rounded-[2.5cqw]"
                />
                <span className="absolute top-[0.9cqw] left-1/2 h-[1.5cqw] w-[5.4cqw] -translate-x-1/2 rounded-full bg-black" />
            </div>
        </div>
    );
}

function Pencil({ className }: { className: string }) {
    return (
        <div className={`absolute flex w-[1.7cqw] flex-col items-center ${className}`}>
            <span className="h-[52cqw] w-full rounded-t-full bg-[linear-gradient(90deg,#c8cbd0,#ffffff_35%,#f2f3f5_65%,#b9bcc2)] shadow-[0_20px_30px_-16px_rgba(0,0,0,0.5)]" />
            <span className="h-[3.6cqw] w-full bg-[linear-gradient(90deg,#c8cbd0,#ffffff_35%,#f2f3f5_65%,#b9bcc2)] [clip-path:polygon(0_0,100%_0,58%_100%,42%_100%)]" />
        </div>
    );
}

export function DeviceShowcase() {
    return (
        <div aria-hidden className="mx-auto w-full max-w-xl [container-type:inline-size]" dir="ltr">
            <div className="relative aspect-[100/92]">
                <Tablet screen={SCORE} className="top-0 left-0" />
                <Tablet screen={SONG} className="top-[10cqw] left-[34cqw]" />
                <Phone screen={HOME} className="top-[46cqw] left-[5cqw]" />
                <Pencil className="top-[20cqw] left-[90cqw] rotate-[6deg]" />
            </div>
        </div>
    );
}
