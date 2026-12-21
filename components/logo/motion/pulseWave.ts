import { PULSE_BASELINE, PULSE_POINTS } from "./logoGeometry";
import { peakSnap, rimOffset } from "./peakSnap";
import { waveLevel } from "../electronicPhase";
import { strikePeak } from "./strike";

export type PulseWave = {
    line: string;
    light: string;
    lineLength: number;
    lightLength: number;
};

export type WavePoint = { x: number; y: number };

const LIGHT_START = 224;
const LIGHT_END = 801;

function toPath(points: WavePoint[]): string {
    return points
        .map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y.toFixed(2)}`)
        .join("");
}

function toLength(points: WavePoint[]): number {
    let total = 0;

    for (let index = 1; index < points.length; index += 1) {
        total += Math.hypot(
            points[index].x - points[index - 1].x,
            points[index].y - points[index - 1].y
        );
    }

    return total;
}

function wavePoints(life: number, seconds: number, struck: number): WavePoint[] {
    return PULSE_POINTS.map((point, index) => {
        const gain = 1 - life * (1 - waveLevel(seconds, index));
        const offset = (point.y - PULSE_BASELINE) * gain;
        const snap =
            life * Math.max(peakSnap(seconds, index), strikePeak(seconds, struck, index));

        return {
            x: point.x,
            y: PULSE_BASELINE + offset + (rimOffset(point.x, index) - offset) * snap,
        };
    });
}

function insideLetters(line: WavePoint[]): WavePoint[] {
    return line.map((point, index) => {
        if (index === 0) {
            return { x: LIGHT_START, y: point.y };
        }

        return index === line.length - 1 ? { x: LIGHT_END, y: point.y } : point;
    });
}

export function pulseLine(life: number, seconds: number, struck: number): string {
    return toPath(insideLetters(wavePoints(life, seconds, struck)));
}

export function pulseWave(life: number, seconds: number, struck: number): PulseWave {
    const line = wavePoints(life, seconds, struck);
    const light = insideLetters(line);

    return {
        line: toPath(line),
        light: toPath(light),
        lineLength: toLength(line),
        lightLength: toLength(light),
    };
}
