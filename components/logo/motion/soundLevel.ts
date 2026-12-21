import { randomNoise } from "./randomNoise";

const STEP_SECONDS = 0.22;
const ATTACK_SECONDS = 0.06;
const DECAY_RATE = 5.5;
const DECAY_FLOOR = 0.4;
const STEPS_PER_BAR = 4;
const ACCENT_MIN = 0.85;
const NORMAL_MIN = 0.4;
const NORMAL_MAX = 0.9;
const TREMOR_DEPTH = 0.06;
const TREMOR_SPEED = 52;

function peak(step: number, band: number): number {
    const accent = step % STEPS_PER_BAR === 0;
    const min = accent ? ACCENT_MIN : NORMAL_MIN;
    const max = accent ? 1 : NORMAL_MAX;

    return min + (max - min) * randomNoise(step, band);
}

function decay(level: number, seconds: number): number {
    return level * (DECAY_FLOOR + (1 - DECAY_FLOOR) * Math.exp(-DECAY_RATE * seconds));
}

export function soundLevel(seconds: number, band: number): number {
    const step = Math.floor(seconds / STEP_SECONDS);
    const elapsed = seconds - step * STEP_SECONDS;
    const target = peak(step, band);
    const from = decay(peak(step - 1, band), STEP_SECONDS - ATTACK_SECONDS);
    const level =
        elapsed < ATTACK_SECONDS
            ? from + (target - from) * (elapsed / ATTACK_SECONDS)
            : decay(target, elapsed - ATTACK_SECONDS);
    const tremor = (1 + Math.sin(seconds * TREMOR_SPEED + band * Math.PI)) / 2;

    return level * (1 - TREMOR_DEPTH * tremor);
}
