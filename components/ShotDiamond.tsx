import type { StoreShot } from "@/lib/storeShots";

type ShotDiamondProps = {
    shots: [StoreShot, StoreShot, StoreShot, StoreShot];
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
            className={`absolute h-auto ${SHADOW} ${className}`}
        />
    );
}

export function ShotDiamond({ shots: [left, top, right, bottom], className = "" }: ShotDiamondProps) {
    return (
        <div aria-hidden dir="ltr" className={`relative aspect-[100/112] ${className}`}>
            <Shot shot={top} className="top-0 left-[31%] z-0 w-[38%]" />
            <Shot shot={left} className="top-[19%] left-0 z-10 w-[44%] -rotate-2" />
            <Shot shot={right} className="top-[19%] right-0 z-10 w-[44%] rotate-2" />
            <Shot shot={bottom} className="bottom-0 left-[29%] z-20 w-[42%]" />
        </div>
    );
}
