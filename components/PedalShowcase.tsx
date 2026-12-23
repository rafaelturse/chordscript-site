import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { PedalDevice } from "@/components/PedalDevice";
import type { Translate } from "@/lib/i18n";

type PedalShowcaseProps = {
    chips: { id: string; icon: LucideIcon }[];
    modes: [LucideIcon, LucideIcon][];
    t: Translate;
};

const PAD_RIBS =
    "repeating-linear-gradient(180deg, transparent 0 10px, color-mix(in oklab, var(--color-ink) 9%, transparent) 10px 12px)";

function Keycap({ icon: Icon }: { icon: LucideIcon }) {
    return (
        <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-bg text-ink shadow-[0_2px_0_var(--color-line)]">
            <Icon aria-hidden size={16} />
        </span>
    );
}

function Pad({ label, icon: Icon, active }: { label: string; icon: LucideIcon; active: boolean }) {
    const press = active ? " pedal-press" : "";

    return (
        <div className="flex flex-1 flex-col items-center gap-3">
            <div
                className={`relative flex aspect-[3/4] w-full items-center justify-center rounded-[22px] border bg-surface${press} ${active ? "border-accent/60 shadow-[0_0_40px_-8px_var(--color-accent)]" : "border-line"}`}
                style={{ backgroundImage: PAD_RIBS }}
            >
                <span
                    className={`flex size-12 items-center justify-center rounded-full ${active ? "bg-accent text-white" : "bg-accent/15 text-accent"}`}
                >
                    <Icon aria-hidden size={26} />
                </span>
            </div>
            <span className="text-sm font-semibold tracking-wide text-muted uppercase">{label}</span>
        </div>
    );
}

export function PedalShowcase({ chips, modes, t }: PedalShowcaseProps) {
    return (
        <section className="mx-[calc(50%-50vw)] mt-28 overflow-hidden bg-[radial-gradient(ellipse_at_75%_50%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_60%)] py-20 sm:mt-36">
            <div className="mx-auto grid max-w-5xl items-center gap-14 px-5 md:grid-cols-[1fr_1.1fr]">
                <div>
                    <h2 className="mb-5 bg-gradient-to-b from-ink to-ink/60 bg-clip-text text-4xl leading-[1.1] font-extrabold tracking-tight text-transparent sm:text-5xl">
                        {t("home.pedalsTitle")}
                    </h2>
                    <p className="mb-8 text-lg leading-relaxed text-muted sm:text-xl">{t("home.pedalsText")}</p>
                    <ul className="flex flex-wrap gap-2">
                        {chips.map(({ id, icon: Icon }) => (
                            <li
                                key={id}
                                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-sm backdrop-blur"
                            >
                                <Icon aria-hidden size={15} className="text-accent" />
                                {t(`chip.${id}`)}
                            </li>
                        ))}
                    </ul>
                </div>
                <div aria-hidden className="mx-auto w-full max-w-md">
                    <PedalDevice />
                    <div className="rounded-[34px] border border-line bg-bg/70 p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] backdrop-blur">
                        <div className="flex items-start gap-4" dir="ltr">
                            <Pad label={t("pedals.previous")} icon={ChevronLeft} active={false} />
                            <div className="mt-6 flex w-10 shrink-0 flex-col items-center gap-2.5 rounded-2xl border border-line bg-surface py-4">
                                {modes.map((_, index) => (
                                    <span
                                        key={index}
                                        className={`size-2 rounded-full ${index === 0 ? "bg-accent shadow-[0_0_10px_var(--color-accent)]" : "bg-line"}`}
                                    />
                                ))}
                            </div>
                            <Pad label={t("pedals.next")} icon={ChevronRight} active />
                        </div>
                    </div>
                    <p className="mt-8 mb-4 text-center text-sm font-semibold text-muted">{t("pedals.modes")}</p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" dir="ltr">
                        {modes.map(([Left, Right], index) => (
                            <div
                                key={index}
                                className="flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface/70 py-2.5"
                            >
                                <Keycap icon={Left} />
                                <Keycap icon={Right} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
