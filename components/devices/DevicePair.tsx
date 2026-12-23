import { DeviceFrame } from "@/components/devices/DeviceFrame";
import type { Screen } from "@/components/devices/screens";

export type PairShots = {
    back: Screen;
    front: Screen;
    backKind: "tablet" | "phone";
};

export function DevicePair({ back, front, backKind }: PairShots) {
    return (
        <div aria-hidden dir="ltr" className="relative mx-auto w-full [container-type:inline-size]">
            {backKind === "tablet" ? (
                <div className="relative aspect-[100/80]">
                    <DeviceFrame kind="tablet" screen={back} className="absolute top-0 left-[14cqw] w-[56cqw]" />
                    <DeviceFrame kind="phone" screen={front} className="absolute top-[24cqw] left-[58cqw] w-[24cqw]" />
                </div>
            ) : (
                <div className="relative aspect-[100/80]">
                    <DeviceFrame
                        kind="phone"
                        screen={back}
                        className="absolute top-0 left-[22cqw] w-[30cqw] -rotate-3"
                    />
                    <DeviceFrame
                        kind="phone"
                        screen={front}
                        className="absolute top-[8cqw] left-[46cqw] w-[30cqw] rotate-3"
                    />
                </div>
            )}
        </div>
    );
}
