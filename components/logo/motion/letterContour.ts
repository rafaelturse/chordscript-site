import { LETTER_OUTLINES } from "./letterOutlines";

type ContourPoint = {
    x: number;
    y: number;
    outX: number;
    outY: number;
};

function toContour(values: number[]): ContourPoint[] {
    const count = values.length / 2;

    return Array.from({ length: count }, (_, index) => {
        const before = ((index + count - 1) % count) * 2;
        const after = ((index + 1) % count) * 2;
        const alongX = values[after] - values[before];
        const alongY = values[after + 1] - values[before + 1];
        const length = Math.hypot(alongX, alongY) || 1;

        return {
            x: values[index * 2],
            y: values[index * 2 + 1],
            outX: alongY / length,
            outY: -alongX / length,
        };
    });
}

export const LETTER_CONTOURS = LETTER_OUTLINES.map(toContour);
