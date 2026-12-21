import { LETTER_CHANNELS } from "./motion/letterEvent";
import { letterFault } from "./motion/letterFault";
import { letterShock } from "./motion/letterShock";
import { LOGO_LETTERS } from "./motion/logoGeometry";
import { neonPower } from "./motion/neonPower";
import { SNAPPER_INDEXES } from "./motion/peakSnap";
import { pulseLine, pulseWave } from "./motion/pulseWave";
import { beatRing, ringAt, snapRing } from "./motion/ringMotion";
import { shockWave, strikeShock } from "./motion/shockWave";
import { letterGlow, STEADY_LETTERS } from "./motion/steadyLetters";
import { letterLight, strikeCharge, strikeFlicker } from "./motion/strike";

const AGO = [0, 1];
const CHANNELS = [0, 1];
const STRIKE_DELAYS = [0, 0.16, 0.38, 0.7, 1.05];

export const ECHO_DELAYS = [0.28, 0.14];

export type LogoState = {
    life: number;
    seconds: number;
    struck: number;
};

export function logoFrame({ life, seconds, struck }: LogoState) {
    const charge = life * strikeCharge(seconds, struck);
    const calm = neonPower(life, seconds);
    const letters = LOGO_LETTERS.map((_, letter) => letterGlow(letter, life, seconds, struck));
    const faults = LETTER_CHANNELS.map((channel) => {
        const { letter, charge: level } = letterFault(seconds, channel);
        const power = life * level;
        const hidden = letter < 0 || STEADY_LETTERS.includes(letter);

        return { letter: hidden ? -1 : letter, power: hidden ? 0 : power * letterLight(seconds, power, letter) };
    });

    return {
        life,
        seconds,
        charge,
        power: (calm + (life - calm) * charge) * strikeFlicker(seconds, charge),
        wave: pulseWave(life, seconds, struck),
        echoes: ECHO_DELAYS.map((delay) => pulseLine(life, seconds - delay, struck)),
        letters,
        faults,
        beatRings: [false, true].flatMap((extra) => AGO.map((ago) => beatRing(seconds, ago, extra))),
        snapRings: SNAPPER_INDEXES.flatMap((snapper) => AGO.map((ago) => snapRing(seconds, snapper, ago))),
        strikeRings: STRIKE_DELAYS.map((delay) => ringAt(seconds - struck - delay)),
        shocks: CHANNELS.map((channel) => shockWave(seconds, channel)),
        strikeShocks: CHANNELS.map((channel) => strikeShock(seconds, struck, channel)),
        letterShocks: LETTER_CHANNELS.map((channel) => letterShock(seconds, channel)),
    };
}

export type LogoFrame = ReturnType<typeof logoFrame>;
