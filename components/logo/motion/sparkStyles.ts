import { randomNoise } from "./randomNoise";

export type Spark = {
    neon: number;
    fill: number;
};

export const DARK: Spark = { neon: 0, fill: 1 };

const FLICKER_STEP = 0.04;
const BLINKOUT_STEP = 0.035;
const BLINKOUT_SECONDS = 0.55;
const CUT_SECONDS = 0.12;
const FADE_SECONDS = 0.3;
const IGNITION_SECONDS = 0.3;
const FAIL_LOW = 0.08;
const FAIL_SPREAD = 0.3;
const OFF_FILL = 0.35;

function param(cycle: number, seed: number, index: number): number {
    return randomNoise(cycle, seed + index * 17);
}

function failing(seconds: number, letter: number, chance: number): Spark {
    const step = Math.floor(seconds / FLICKER_STEP);

    if (randomNoise(step, letter * 13 + 1201) < chance) {
        return { neon: 1, fill: 1 };
    }

    return { neon: 0, fill: FAIL_LOW + FAIL_SPREAD * randomNoise(step, letter * 13 + 1301) };
}

function blinkOut(t: number, seconds: number, letter: number): Spark {
    if (t >= BLINKOUT_SECONDS) {
        return DARK;
    }

    const step = Math.floor(seconds / BLINKOUT_STEP);
    const on = step % 2 === 0 && randomNoise(step, letter + 1401) > t / BLINKOUT_SECONDS;

    return on ? { neon: 1, fill: 1 } : { neon: 0.1, fill: 0.55 };
}

export function blinkSpark(age: number, cycle: number, seed: number): Spark {
    const count = 2 + Math.floor(param(cycle, seed, 1) * 3);
    const on = 0.08 + 0.08 * param(cycle, seed, 2);
    const period = on + 0.12 + 0.15 * param(cycle, seed, 3);

    if (age >= count * period) {
        return DARK;
    }

    return age % period < on ? { neon: 1, fill: 1 } : DARK;
}

export function riseSpark(age: number, seconds: number, cycle: number, seed: number, letter: number): Spark {
    const rise = 0.8 + 0.6 * param(cycle, seed, 4);
    const hold = 0.3 + 0.4 * param(cycle, seed, 5);
    const blinks = param(cycle, seed, 6) < 0.5;

    if (age < rise) {
        const x = age / rise;
        const shimmer = 0.88 + 0.12 * randomNoise(Math.floor(seconds / FLICKER_STEP), letter + 1501);

        return { neon: x * x * shimmer, fill: 1 };
    }

    const t = age - rise - hold;

    if (t < 0) {
        return { neon: 1, fill: 1 };
    }

    if (blinks) {
        return blinkOut(t, seconds, letter);
    }

    return t < CUT_SECONDS ? { neon: 1 - t / CUT_SECONDS, fill: 1 } : DARK;
}

export function stutterSpark(age: number, seconds: number, cycle: number, seed: number, letter: number): Spark {
    const stutter = 0.5 + 0.6 * param(cycle, seed, 7);
    const lights = param(cycle, seed, 8) < 0.55;
    const rest = 0.6 + 0.7 * param(cycle, seed, 9);

    if (age < stutter) {
        const progress = age / stutter;
        const chance = lights ? 0.2 + 0.65 * progress : 0.75 - 0.6 * progress;

        return failing(seconds, letter, chance);
    }

    const t = age - stutter;

    if (lights) {
        if (t < rest) {
            return { neon: 1, fill: 1 };
        }

        const fade = 1 - (t - rest) / FADE_SECONDS;

        return fade > 0 ? { neon: fade, fill: 1 } : DARK;
    }

    return t < rest ? { neon: 0, fill: OFF_FILL } : DARK;
}

export function cascadeSpark(
    age: number,
    seconds: number,
    cycle: number,
    seed: number,
    letter: number,
    index: number
): Spark {
    const delay = 0.1 + 0.08 * param(cycle, seed, 10);
    const hold = 0.7 + 0.5 * param(cycle, seed, 11);
    const blinks = param(cycle, seed, 12) < 0.5;
    const local = age - index * delay;

    if (local < 0) {
        return DARK;
    }

    if (local < IGNITION_SECONDS) {
        return failing(seconds, letter, 0.35 + 0.6 * (local / IGNITION_SECONDS));
    }

    const t = local - IGNITION_SECONDS - hold;

    if (t < 0) {
        return { neon: 1, fill: 1 };
    }

    if (blinks) {
        return blinkOut(t, seconds, letter);
    }

    return t < FADE_SECONDS ? { neon: 1 - t / FADE_SECONDS, fill: 1 } : DARK;
}
