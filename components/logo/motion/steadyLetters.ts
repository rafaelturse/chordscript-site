import { letterSpark } from "./letterSpark";
import { LOGO_LETTERS } from "./logoGeometry";
import { neonPower } from "./neonPower";
import { letterLight, strikeCharge } from "./strike";

type LetterGlow = {
    fill: number;
    neon: number;
    spark: number;
};

const STEADY_IDS = ["chord-c", "script-s"];

export const STEADY_LETTERS = LOGO_LETTERS.flatMap((letter, index) =>
    STEADY_IDS.includes(letter.id) ? [index] : []
);

export function letterGlow(letter: number, life: number, seconds: number, struck: number): LetterGlow {
    const strike = life * strikeCharge(seconds, struck);
    const light = letterLight(seconds, strike, letter);
    const spark = letterSpark(seconds, letter);
    const sparkNeon = life * spark.neon;
    const fill = Math.min(light, 1 - life * (1 - spark.fill));

    if (!STEADY_LETTERS.includes(letter)) {
        return { fill, neon: Math.max(strike * light, sparkNeon), spark: sparkNeon };
    }

    const calm = neonPower(life, seconds);
    const charge = Math.max(strike, sparkNeon);

    return { fill, neon: (calm + (life - calm) * charge) * light, spark: sparkNeon };
}
