import type { StoreShot } from "@/lib/storeShots";

type ShotFanProps = {
    shots: [StoreShot, StoreShot, StoreShot];
    emphasis?: "center" | "sides";
    className?: string;
};

const SHADOW = "drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]";

function Shot({ shot, className }: { shot: StoreShot; className: string }) {
    return (
        <img
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt=""
            loading="lazy"
            className={`relative h-auto ${SHADOW} ${className}`}
        />
    );
}

export function ShotFan({ shots: [left, center, right], emphasis = "center", className = "" }: ShotFanProps) {
    if (emphasis === "sides") {
        return (
            <div aria-hidden dir="ltr" className={`flex items-end justify-center ${className}`}>
                <Shot shot={left} className="z-10 -mr-[16%] w-[50%] -rotate-2" />
                <Shot shot={center} className="z-0 mb-[30%] w-[38%]" />
                <Shot shot={right} className="z-10 -ml-[16%] w-[50%] rotate-2" />
            </div>
        );
    }

    return (
        <div aria-hidden dir="ltr" className={`flex items-end justify-center ${className}`}>
            <Shot shot={left} className="z-0 -mr-[9%] w-[34%] -rotate-3" />
            <Shot shot={center} className="z-10 mb-[4%] w-[40%]" />
            <Shot shot={right} className="z-0 -ml-[9%] w-[34%] rotate-3" />
        </div>
    );
}
