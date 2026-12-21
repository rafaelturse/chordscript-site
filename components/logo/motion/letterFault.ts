import { LETTER_CHANNELS, letterEvent } from "./letterEvent";
import type { LetterTurn } from "./letterEvent";
import { randomNoise } from "./randomNoise";

export type LetterFault = {
    letter: number;
    charge: number;
};

const TURNS: LetterTurn[] = [
    { slot: 2.6, spread: 0.9, stride: 7, first: 3, seed: 907 },
    { slot: 2.6, spread: 0.9, stride: 7, first: 8, seed: 947 },
];
const ATTACK_SECONDS = 0.05;
const MIN_SECONDS = 0.7;
const EXTRA_SECONDS = 0.6;
const FADE_SECONDS = 0.35;
const NO_FAULT: LetterFault = { letter: -1, charge: 0 };

export function letterFault(seconds: number, channel: number): LetterFault {
    const turn = TURNS[channel];
    const event = letterEvent(seconds, turn);

    if (!event) {
        return NO_FAULT;
    }

    const full = MIN_SECONDS + EXTRA_SECONDS * randomNoise(event.cycle, turn.seed + 2);
    const attack = Math.min(1, event.age / ATTACK_SECONDS);
    const fade = Math.min(1, 1 - (event.age - full) / FADE_SECONDS);

    if (fade <= 0) {
        return NO_FAULT;
    }

    return { letter: event.letter, charge: attack * fade };
}

export function letterFaultCharge(seconds: number, letter: number): number {
    let charge = 0;

    for (const channel of LETTER_CHANNELS) {
        const fault = letterFault(seconds, channel);

        if (fault.letter === letter) {
            charge = Math.max(charge, fault.charge);
        }
    }

    return charge;
}
