import { randomNoise } from "./randomNoise";

export const NEVER_STRUCK = -100;

const ATTACK_SECONDS = 0.04;
const FULL_SECONDS = 1.6;
const FADE_SECONDS = 1.1;
const FIRST_PEAK = 2;
const LAST_PEAK = 9;
const PEAK_STEP = 0.1;
const PEAK_DECAY = 5;
const PEAK_CHANCE = 0.62;
const PEAK_MIN = 0.45;
const NEON_STEP = 0.055;
const NEON_FAULT = 0.22;
const NEON_LOW = 0.25;
const LETTER_STEP = 0.05;
const LETTER_STEP_SPREAD = 0.06;
const LETTER_FAULT = 0.6;
const LETTER_DARK = 0.06;
const LETTER_DIM = 0.4;

export function strikeCharge(seconds: number, struck: number): number {
    const age = seconds - struck;

    if (age < 0 || age >= FULL_SECONDS + FADE_SECONDS) {
        return 0;
    }

    if (age < ATTACK_SECONDS) {
        return age / ATTACK_SECONDS;
    }

    return age < FULL_SECONDS ? 1 : 1 - (age - FULL_SECONDS) / FADE_SECONDS;
}

export function strikePeak(seconds: number, struck: number, index: number): number {
    const charge = strikeCharge(seconds, struck);

    if (charge <= 0 || index < FIRST_PEAK || index > LAST_PEAK) {
        return 0;
    }

    const step = Math.floor(seconds / PEAK_STEP);
    const elapsed = seconds - step * PEAK_STEP;

    if (randomNoise(step, index * 3 + 401) > PEAK_CHANCE) {
        return 0;
    }

    const height = PEAK_MIN + (1 - PEAK_MIN) * randomNoise(step, index * 3 + 402);

    return charge * height * Math.exp(-PEAK_DECAY * elapsed);
}

export function strikeFlicker(seconds: number, charge: number): number {
    if (charge <= 0) {
        return 1;
    }

    return randomNoise(Math.floor(seconds / NEON_STEP), 503) < NEON_FAULT * charge ? NEON_LOW : 1;
}

export function letterLight(seconds: number, charge: number, letter: number): number {
    if (charge <= 0) {
        return 1;
    }

    const length = LETTER_STEP + LETTER_STEP_SPREAD * randomNoise(letter, 601);
    const step = Math.floor(seconds / length);

    if (randomNoise(step, letter + 701) >= LETTER_FAULT * charge) {
        return 1;
    }

    return LETTER_DARK + LETTER_DIM * randomNoise(step, letter + 801) ** 2;
}
