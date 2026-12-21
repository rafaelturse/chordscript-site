import { LOGO_DISC, PULSE_BASELINE } from "./logoGeometry";
import { phaseAt } from "../electronicPhase";
import { randomNoise } from "./randomNoise";
import { strikeCharge } from "./strike";

export type ShockWave = {
    spark: string;
    ghost: string;
    sparkPower: number;
    ghostPower: number;
};

type ShockSize = {
    height: number;
    radius: number;
};

const SLOT_SECONDS = 1.2;
const START_SPREAD = 0.6;
const ECHO_DELAY = 0.06;
const ECHO_CHANCE = 0.6;
const FIRST_CHANCE = 0.2;
const SWEEP_SECONDS = 0.09;
const SPARK_SPAN = 0.45;
const GHOST_SECONDS = 0.32;
const GHOST_SHRINK = 0.22;
const START_X = 224;
const END_X = 801;
const PIECES = 38;
const MIN_HEIGHT = 0.25;
export const NO_PATH = "M0 0";
export const HIDDEN_SHOCK: ShockWave = { spark: NO_PATH, ghost: NO_PATH, sparkPower: 0, ghostPower: 0 };
const CALM: ShockSize = { height: 175, radius: 250 };
const STRIKE: ShockSize = { height: 400, radius: 455 };
const STRIKE_SLOT = 0.36;
const STRIKE_MIN_CHARGE = 0.2;

function shockOffset(
    ratio: number,
    piece: number,
    seed: number,
    scale: number,
    size: ShockSize
): number {
    const x = START_X + (END_X - START_X) * ratio;
    const reach = Math.sqrt(Math.max(0, size.radius ** 2 - (x - LOGO_DISC.cx) ** 2));
    const lift = PULSE_BASELINE - LOGO_DISC.cy;
    const side = piece % 2 === 0 ? 1 : -1;
    const height = MIN_HEIGHT + (1 - MIN_HEIGHT) * randomNoise(piece, seed) ** 1.6;
    const offset = side * height * size.height * scale * Math.sin(Math.PI * ratio);

    return Math.max(-reach - lift, Math.min(Math.max(0, reach - lift), offset));
}

function shockPath(
    from: number,
    to: number,
    seed: number,
    scale: number,
    size: ShockSize
): string {
    const first = Math.max(0, Math.floor(from * PIECES));
    const last = Math.min(PIECES, Math.ceil(to * PIECES));

    if (last - first < 1) {
        return NO_PATH;
    }

    let path = "";

    for (let piece = first; piece <= last; piece += 1) {
        const ratio = piece / PIECES;
        const x = START_X + (END_X - START_X) * ratio;
        const y = PULSE_BASELINE + shockOffset(ratio, piece, seed, scale, size);

        path += `${piece === first ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }

    return path;
}

function shockAt(age: number, seed: number, size: ShockSize): ShockWave {
    const sweep = age / SWEEP_SECONDS;
    const fade = 1 - (age - SWEEP_SECONDS) / GHOST_SECONDS;

    if (age < 0 || fade <= 0) {
        return HIDDEN_SHOCK;
    }

    const scale = 1 - GHOST_SHRINK * (1 - Math.min(1, fade));
    const head = Math.min(1, sweep);
    const alive = sweep < 1 + SPARK_SPAN;

    return {
        spark: alive ? shockPath(sweep - SPARK_SPAN, head, seed, scale, size) : NO_PATH,
        ghost: shockPath(0, head, seed, scale, size),
        sparkPower: alive ? 1 : 0,
        ghostPower: Math.min(1, fade) ** 2,
    };
}

export function shockWave(seconds: number, channel: number): ShockWave {
    const slot = Math.floor(seconds / SLOT_SECONDS);
    const start = START_SPREAD * randomNoise(slot, 23) + channel * ECHO_DELAY;

    const density = phaseAt(slot * SLOT_SECONDS).density;

    if (randomNoise(slot, 31) > density + FIRST_CHANCE) {
        return HIDDEN_SHOCK;
    }

    if (channel > 0 && randomNoise(slot, 29) > ECHO_CHANCE) {
        return HIDDEN_SHOCK;
    }

    return shockAt(seconds - slot * SLOT_SECONDS - start, slot * 5 + channel * 71 + 3, CALM);
}

export function strikeShock(seconds: number, struck: number, channel: number): ShockWave {
    const age = seconds - struck - (channel * STRIKE_SLOT) / 2;

    if (age < 0 || strikeCharge(seconds, struck) < STRIKE_MIN_CHARGE) {
        return HIDDEN_SHOCK;
    }

    const slot = Math.floor(age / STRIKE_SLOT);
    const seed = Math.floor(struck * 10) + slot * 7 + channel * 113;

    return shockAt(age - slot * STRIKE_SLOT, seed, STRIKE);
}
