const PAGES = ["/screens/pedal-sheet-1.webp", "/screens/pedal-sheet-2.webp"];

function Chart({ moving }: { moving: boolean }) {
    return (
        <div className="relative h-full w-1/4 overflow-hidden">
            <img
                src="/device-song.webp"
                width={1032}
                height={1376}
                alt=""
                loading="lazy"
                className={`absolute inset-x-0 top-0 block h-auto w-full${moving ? " pedal-scroll" : ""}`}
            />
        </div>
    );
}

export function PedalDevice() {
    return (
        <div
            aria-hidden
            className="mx-auto mb-8 w-[88%] rounded-[22px] bg-[#0c0c0e] p-2.5 shadow-[0_0_0_1px_#9ea3ab,0_0_0_2px_#e4e6ea,0_40px_70px_-30px_rgba(0,0,0,0.55)]"
        >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[13px] bg-[#111113]">
                <div className="pedal-track flex h-full w-[400%]">
                    <Chart moving />
                    {PAGES.map((src) => (
                        <div key={src} className="h-full w-1/4">
                            <img
                                src={src}
                                width={1032}
                                height={774}
                                alt=""
                                loading="lazy"
                                className="block h-full w-full object-cover object-top"
                            />
                        </div>
                    ))}
                    <Chart moving={false} />
                </div>
            </div>
        </div>
    );
}
