import { soundLevel } from "./soundLevel";

type PhaseKind = "groove" | "ripple" | "heart" | "calm" | "storm";

type Phase = {
    kind: PhaseKind;
    bars: number;
    density: number;
    ring: number;
    extraRing: number;
    extraDelay: number;
};

export const BAR_SECONDS = 0.88;

const PHASES: Phase[] = [
    { kind: "groove", bars: 5, density: 0.8, ring: 0.5, extraRing: 0, extraDelay: 0 },
    { kind: "ripple", bars: 4, density: 0.5, ring: 0.65, extraRing: 0.3, extraDelay: 0.44 },
    { kind: "heart", bars: 5, density: 0.3, ring: 0.95, extraRing: 0.6, extraDelay: 0.24 },
    { kind: "storm", bars: 5, density: 1.4, ring: 0.8, extraRing: 0.8, extraDelay: 0.44 },
    { kind: "calm", bars: 3, density: 0.25, ring: 0.3, extraRing: 0, extraDelay: 0 },
];
const TOTAL_BARS = PHASES.reduce((total, phase) => total + phase.bars, 0);
const BLEND_SECONDS = 0.3;
const HEART_DECAY = 9;
const HEART_FLOOR = 0.16;
const HEART_SECOND = 0.7;
const RIPPLE_FLOOR = 0.24;
const RIPPLE_START = -1;
const RIPPLE_REACH = 14;
const RIPPLE_SPREAD = 1.6;
const CALM_GAIN = 0.5;
const STORM_SPEED = 2;

function phaseIndex(seconds: number): number {
    const bar = Math.floor(Math.max(0, seconds) / BAR_SECONDS) % TOTAL_BARS;
    let passed = 0;

    for (let index = 0; index < PHASES.length; index += 1) {
        passed += PHASES[index].bars;

        if (bar < passed) {
            return index;
        }
    }

    return 0;
}

export function phaseAt(seconds: number): Phase {
    return PHASES[phaseIndex(seconds)];
}

function beat(age: number): number {
    if (age < 0) {
        return 0;
    }

    return Math.min(1, age / 0.05) * Math.exp(-HEART_DECAY * Math.max(0, age - 0.05));
}

function levelOf(phase: Phase, seconds: number, band: number): number {
    const inBar = seconds - Math.floor(seconds / BAR_SECONDS) * BAR_SECONDS;

    if (phase.kind === "heart") {
        const second = HEART_SECOND * beat(inBar - phase.extraDelay);

        return HEART_FLOOR + (1 - HEART_FLOOR) * Math.max(beat(inBar), second);
    }

    if (phase.kind === "ripple") {
        const center = RIPPLE_START + (inBar / BAR_SECONDS) * RIPPLE_REACH;

        return (
            RIPPLE_FLOOR +
            (1 - RIPPLE_FLOOR) * Math.exp(-((band - center) ** 2) / RIPPLE_SPREAD)
        );
    }

    if (phase.kind === "storm") {
        return soundLevel(seconds * STORM_SPEED, band);
    }

    return soundLevel(seconds, band) * (phase.kind === "calm" ? CALM_GAIN : 1);
}

export function waveLevel(seconds: number, band: number): number {
    const current = levelOf(phaseAt(seconds), seconds, band);
    const nextIndex = phaseIndex(seconds + BLEND_SECONDS);

    if (nextIndex === phaseIndex(seconds)) {
        return current;
    }

    const toBar = BAR_SECONDS - (seconds - Math.floor(seconds / BAR_SECONDS) * BAR_SECONDS);
    const amount = 1 - toBar / BLEND_SECONDS;

    return current + (levelOf(PHASES[nextIndex], seconds, band) - current) * amount;
}
