import { LOGO_LETTERS } from "./logoGeometry";
import { phaseAt } from "../electronicPhase";
import { randomNoise } from "./randomNoise";

export const LETTER_CHANNELS = [0, 1];

export type LetterTurn = {
    slot: number;
    spread: number;
    stride: number;
    first: number;
    seed: number;
};

type LetterEvent = {
    cycle: number;
    letter: number;
    age: number;
};

const LETTER_COUNT = LOGO_LETTERS.length;
const BASE_CHANCE = 0.4;
const DENSITY_CHANCE = 0.45;

export function letterEvent(seconds: number, turn: LetterTurn): LetterEvent | null {
    const { slot, spread, stride, first, seed } = turn;
    const cycle = Math.floor(seconds / slot);
    const start = cycle * slot + spread * randomNoise(cycle, seed);
    const chance = BASE_CHANCE + DENSITY_CHANCE * phaseAt(start).density;

    if (seconds < start || randomNoise(cycle, seed + 1) >= chance) {
        return null;
    }

    return {
        cycle,
        letter: (first + cycle * stride) % LETTER_COUNT,
        age: seconds - start,
    };
}
