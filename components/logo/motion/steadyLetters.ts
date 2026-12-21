import { letterFaultCharge } from "./letterFault";
import { LOGO_LETTERS } from "./logoGeometry";
import { neonPower } from "./neonPower";
import { letterLight, strikeCharge } from "./strike";

type LetterGlow = {
    fill: number;
    neon: number;
};

const STEADY_IDS = ["chord-c", "script-s"];

export const STEADY_LETTERS = LOGO_LETTERS.flatMap((letter, index) =>
    STEADY_IDS.includes(letter.id) ? [index] : []
);

export function letterGlow(letter: number, life: number, seconds: number, struck: number): LetterGlow {
    const charge = life * Math.max(strikeCharge(seconds, struck), letterFaultCharge(seconds, letter));
    const light = letterLight(seconds, charge, letter);

    if (!STEADY_LETTERS.includes(letter)) {
        return { fill: light, neon: charge * light };
    }

    const calm = neonPower(life, seconds);

    return { fill: light, neon: (calm + (life - calm) * charge) * light };
}
