import type { ReactNode } from "react";
import type { Screen } from "@/components/devices/screens";

type DeviceKind = "tablet" | "phone" | "android-tablet" | "android-phone";

type DeviceFrameProps = {
    kind: DeviceKind;
    screen: Screen;
    className?: string;
    children?: ReactNode;
};

const EDGE =
    "shadow-[0_0_0_1px_#9ea3ab,0_0_0_2px_#e4e6ea,0_40px_70px_-30px_rgba(0,0,0,0.55),0_18px_30px_-18px_rgba(0,0,0,0.4)]";

const SHAPES: Record<DeviceKind, { frame: string; screen: string }> = {
    tablet: { frame: "rounded-[6cqw] p-[2.8cqw]", screen: "rounded-[3.4cqw]" },
    "android-tablet": {
        frame: "rounded-[4cqw] p-[3.4cqw]",
        screen: "rounded-[1.6cqw]",
    },
    phone: { frame: "rounded-[17cqw] p-[4.2cqw]", screen: "rounded-[13cqw]" },
    "android-phone": {
        frame: "rounded-[11cqw] p-[3.4cqw]",
        screen: "rounded-[8cqw]",
    },
};

export function DeviceFrame({ kind, screen, className = "", children }: DeviceFrameProps) {
    const shape = SHAPES[kind];

    return (
        <div className={`[container-type:inline-size] ${className}`}>
            <div className={`bg-[#0c0c0e] ${shape.frame} ${EDGE}`}>
                <div className="relative">
                    <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt=""
                        loading="lazy"
                        className={`block h-auto w-full ${shape.screen}`}
                    />
                    {children ? (
                        <div className={`absolute inset-0 overflow-hidden ${shape.screen}`}>{children}</div>
                    ) : null}
                    {kind === "phone" ? (
                        <span className="absolute top-[4.6cqw] left-1/2 h-[8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" />
                    ) : null}
                    {kind === "android-phone" ? (
                        <span className="absolute top-[3.6cqw] left-1/2 size-[5cqw] -translate-x-1/2 rounded-full bg-black" />
                    ) : null}
                </div>
            </div>
        </div>
    );
}
