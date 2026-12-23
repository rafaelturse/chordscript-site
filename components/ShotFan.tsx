import type { StoreShot } from "@/lib/storeShots";

type ShotFanProps = {
  shots: [StoreShot, StoreShot, StoreShot];
  className?: string;
};

const SHADOW = "drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]";

export function ShotFan({
  shots: [left, center, right],
  className = "",
}: ShotFanProps) {
  return (
    <div
      aria-hidden
      dir="ltr"
      className={`flex items-end justify-center ${className}`}
    >
      <img
        src={left.src}
        width={left.width}
        height={left.height}
        alt=""
        loading="lazy"
        className={`relative z-0 -mr-[9%] h-auto w-[34%] -rotate-3 ${SHADOW}`}
      />
      <img
        src={center.src}
        width={center.width}
        height={center.height}
        alt=""
        loading="lazy"
        className={`relative z-10 mb-[4%] h-auto w-[40%] ${SHADOW}`}
      />
      <img
        src={right.src}
        width={right.width}
        height={right.height}
        alt=""
        loading="lazy"
        className={`relative z-0 -ml-[9%] h-auto w-[34%] rotate-3 ${SHADOW}`}
      />
    </div>
  );
}
