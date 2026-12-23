import { DeviceFrame } from "@/components/devices/DeviceFrame";
import { SCREENS } from "@/components/devices/screens";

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
                <DeviceFrame kind="tablet" screen={SCREENS.score} className="absolute top-0 left-0 w-[50cqw]" />
                <DeviceFrame
                    kind="tablet"
                    screen={SCREENS.song}
                    className="absolute top-[10cqw] left-[34cqw] w-[50cqw]"
                />
                <DeviceFrame
                    kind="phone"
                    screen={SCREENS.homeLightPhone}
                    className="absolute top-[46cqw] left-[5cqw] w-[19cqw]"
                />
                <Pencil className="top-[20cqw] left-[90cqw] rotate-[6deg]" />
            </div>
        </div>
    );
}
