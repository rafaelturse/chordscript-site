import { LOGO_DISC, PULSE_BASELINE } from "./logoGeometry";
import { phaseAt } from "../electronicPhase";
import { randomNoise } from "./randomNoise";

type SnapEvent = {
    age: number;
    peak: number;
};

const FIRST_PEAK = 2;
const PEAK_COUNT = 8;
const RIM_RADIUS = 470;
const SNAPPERS = [
    { slot: 1.5, spread: 0.9, chance: 0.7, seed: 211 },
    { slot: 2.3, spread: 1.7, chance: 0.6, seed: 307 },
];
const DECAY_RATE = 13;
const HOLD_SECONDS = 0.05;
const END_SECONDS = 0.55;

export const SNAP_ATTACK_SECONDS = 0.045;
export const SNAPPER_INDEXES = SNAPPERS.map((_, index) => index);

export function snapEvent(seconds: number, snapper: number, slotsAgo: number): SnapEvent | null {
    const { slot, spread, chance, seed } = SNAPPERS[snapper];
    const cycle = Math.floor(seconds / slot) - slotsAgo;
    const start = cycle * slot + spread * randomNoise(cycle, seed);
    const age = seconds - start;

    if (cycle < 0 || age < 0 || randomNoise(cycle, seed + 2) >= chance * phaseAt(start).density) {
        return null;
    }

    return { age, peak: FIRST_PEAK + Math.floor(randomNoise(cycle, seed + 1) * PEAK_COUNT) };
}

export function peakSnap(seconds: number, index: number): number {
    let strongest = 0;

    for (const snapper of SNAPPER_INDEXES) {
        const event = snapEvent(seconds, snapper, 0);

        if (event && event.peak === index && event.age < END_SECONDS) {
            const level =
                event.age < SNAP_ATTACK_SECONDS
                    ? event.age / SNAP_ATTACK_SECONDS
                    : Math.exp(
                          -DECAY_RATE * Math.max(0, event.age - SNAP_ATTACK_SECONDS - HOLD_SECONDS)
                      );

            strongest = Math.max(strongest, level);
        }
    }

    return strongest;
}

export function rimOffset(x: number, index: number): number {
    const reach = Math.sqrt(Math.max(0, RIM_RADIUS ** 2 - (x - LOGO_DISC.cx) ** 2));
    const direction = index % 2 === 0 ? -1 : 1;

    return LOGO_DISC.cy + direction * reach - PULSE_BASELINE;
}
