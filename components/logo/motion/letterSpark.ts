import { LOGO_LETTERS } from "./logoGeometry";
import { phaseAt } from "./pulsePhase";
import { randomNoise } from "./randomNoise";
import { blinkSpark, cascadeSpark, DARK, riseSpark, stutterSpark } from "./sparkStyles";
import type { Spark } from "./sparkStyles";

type SparkChannel = {
    slot: number;
    spread: number;
    stride: number;
    first: number;
    seed: number;
};

const CHANNELS: SparkChannel[] = [
    { slot: 3.4, spread: 0.6, stride: 7, first: 3, seed: 907 },
    { slot: 3.4, spread: 0.6, stride: 5, first: 8, seed: 947 },
    { slot: 4.6, spread: 0.8, stride: 3, first: 1, seed: 983 },
];
const LETTER_COUNT = LOGO_LETTERS.length;
const BASE_CHANCE = 0.35;
const DENSITY_CHANCE = 0.45;
const BLINK = 0.25;
const RISE = 0.5;
const SINGLE = 0.72;

function memberIndex(letter: number, base: number, count: number, gap: number): number {
    for (let index = 0; index < count; index += 1) {
        if ((((base + index * gap) % LETTER_COUNT) + LETTER_COUNT) % LETTER_COUNT === letter) {
            return index;
        }
    }

    return -1;
}

function channelSpark(seconds: number, letter: number, channel: SparkChannel): Spark {
    const { slot, spread, stride, first, seed } = channel;
    const cycle = Math.floor(seconds / slot);
    const start = cycle * slot + spread * randomNoise(cycle, seed);
    const chance = BASE_CHANCE + DENSITY_CHANCE * phaseAt(start).density;

    if (seconds < start || randomNoise(cycle, seed + 1) >= chance) {
        return DARK;
    }

    const age = seconds - start;
    const style = randomNoise(cycle, seed + 2);
    const base = (first + cycle * stride) % LETTER_COUNT;

    if (style < SINGLE) {
        if (letter !== base) {
            return DARK;
        }

        if (style < BLINK) {
            return blinkSpark(age, cycle, seed);
        }

        return style < RISE
            ? riseSpark(age, seconds, cycle, seed, letter)
            : stutterSpark(age, seconds, cycle, seed, letter);
    }

    const shape = randomNoise(cycle, seed + 3);
    const cascade = randomNoise(cycle, seed + 4) < 0.5;
    const count = cascade ? 3 + Math.floor(shape * 4) : 2 + Math.floor(shape * 3);
    const gap = cascade ? (randomNoise(cycle, seed + 5) < 0.5 ? 1 : -1) : 2 + Math.floor(randomNoise(cycle, seed + 5) * 2);
    const index = memberIndex(letter, base, count, gap);

    if (index < 0) {
        return DARK;
    }

    if (cascade) {
        return cascadeSpark(age, seconds, cycle, seed, letter, index);
    }

    return randomNoise(cycle, seed + 6) < 0.5
        ? riseSpark(age, seconds, cycle, seed, letter)
        : stutterSpark(age, seconds, cycle, seed, letter);
}

export function letterSpark(seconds: number, letter: number): Spark {
    let neon = 0;
    let fill = 1;

    for (const channel of CHANNELS) {
        const spark = channelSpark(seconds, letter, channel);

        neon = Math.max(neon, spark.neon);
        fill = Math.min(fill, spark.fill);
    }

    return { neon, fill };
}
