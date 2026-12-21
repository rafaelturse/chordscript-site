import { LETTER_CONTOURS } from "./letterContour";
import { letterEvent } from "./letterEvent";
import type { LetterTurn } from "./letterEvent";
import { randomNoise } from "./randomNoise";
import { HIDDEN_SHOCK, NO_PATH } from "./shockWave";
import type { ShockWave } from "./shockWave";

const TURNS: LetterTurn[] = [
    { slot: 1.9, spread: 0.8, stride: 4, first: 6, seed: 809 },
    { slot: 1.9, spread: 0.8, stride: 4, first: 1, seed: 853 },
];
const BURSTS = 3;
const BURST_SECONDS = 0.24;
const SWEEP_SECONDS = 0.15;
const SPARK_SPAN = 0.4;
const GHOST_SECONDS = 0.34;
const INWARD = 10;
const OUTWARD = 44;

function boltPath(letter: number, from: number, to: number, seed: number): string {
    const contour = LETTER_CONTOURS[letter];
    const count = contour.length;
    const first = Math.max(0, Math.floor(from * count));
    const last = Math.min(count, Math.ceil(to * count));
    const origin = Math.floor(randomNoise(seed, 11) * count);

    if (last - first < 1) {
        return NO_PATH;
    }

    let path = "";

    for (let step = first; step <= last; step += 1) {
        const point = contour[(origin + step) % count];
        const force = randomNoise(step % count, seed) ** 1.4;
        const offset = step % 2 === 0 ? OUTWARD * force : -INWARD * force;
        const x = point.x + point.outX * offset;
        const y = point.y + point.outY * offset;

        path += `${step === first ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }

    return path;
}

export function letterShock(seconds: number, channel: number): ShockWave {
    const event = letterEvent(seconds, TURNS[channel]);

    if (!event) {
        return HIDDEN_SHOCK;
    }

    const burst = Math.min(BURSTS - 1, Math.floor(event.age / BURST_SECONDS));
    const age = event.age - burst * BURST_SECONDS;
    const fade = 1 - (age - SWEEP_SECONDS) / GHOST_SECONDS;

    if (fade <= 0) {
        return HIDDEN_SHOCK;
    }

    const seed = event.cycle * 13 + burst * 5 + channel * 71 + 1;
    const sweep = age / SWEEP_SECONDS;
    const head = Math.min(1, sweep);
    const alive = sweep < 1 + SPARK_SPAN;

    return {
        spark: alive ? boltPath(event.letter, sweep - SPARK_SPAN, head, seed) : NO_PATH,
        ghost: boltPath(event.letter, 0, head, seed),
        sparkPower: alive ? 1 : 0,
        ghostPower: Math.min(1, fade) ** 2,
    };
}
