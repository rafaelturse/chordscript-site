export function randomNoise(step: number, seed: number): number {
    const value = Math.sin(step * 127.1 + seed * 311.7) * 43758.5453;

    return value - Math.floor(value);
}
