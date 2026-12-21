import { waveLevel } from "../electronicPhase";
import { randomNoise } from "./randomNoise";

const IGNITION_SECONDS = 0.07;
const IGNITION_LOW = 0.15;
const LOUDNESS_BAND = 6;
const LOUDNESS_FLOOR = 0.72;
const BLINK_CYCLE = 6.5;
const BLINK_STEP = 0.06;
const BLINK_LEVELS = [0.45, 1, 0.6];

export function neonPower(life: number, seconds: number): number {
    if (life <= 0) {
        return 0;
    }

    if (life < 1) {
        const step = Math.floor(seconds / IGNITION_SECONDS);

        return randomNoise(step, 9) < life * 1.15 ? 0.4 + 0.6 * life : IGNITION_LOW;
    }

    const loudness = Math.min(1, waveLevel(seconds, LOUDNESS_BAND));
    const blink = Math.floor((seconds % BLINK_CYCLE) / BLINK_STEP) - 60;
    const dip = blink >= 0 && blink < BLINK_LEVELS.length ? BLINK_LEVELS[blink] : 1;

    return dip * (LOUDNESS_FLOOR + (1 - LOUDNESS_FLOOR) * loudness);
}
