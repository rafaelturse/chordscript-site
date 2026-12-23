import { LOGO_DISC, LOGO_LETTERS, PULSE_LENGTH, PULSE_POINTS, PULSE_WIDTH } from "./motion/logoGeometry";
import type { RingState } from "./motion/ringMotion";
import type { ShockWave } from "./motion/shockWave";
import { STEADY_LETTERS } from "./motion/steadyLetters";
import type { LogoFrame } from "./logoFrame";

type Attributes = Record<string, string | number>;

export type LogoLayer = {
    key: string;
    tag: "path" | "circle";
    fixed: Attributes;
    update: (frame: LogoFrame) => Attributes;
};

const NEON = "var(--logo-neon)";
const LETTERS = "var(--logo-letters)";
const WHITE = "#ffffff";
const STILL_WAVE = `M${PULSE_POINTS.map(({ x, y }) => `${x} ${y}`).join("L")}`;

const LETTER_BLOOM = [
    { width: 76, opacity: 0.12 },
    { width: 50, opacity: 0.2 },
    { width: 30, opacity: 0.4 },
];
const RING_STROKES = [
    { width: 34, opacity: 0.35 },
    { width: 9, opacity: 1 },
];
const ECHO = [{ opacity: 0.22 }, { opacity: 0.38 }];
const ECHO_WIDTH = 20;
const PULSE_NEON = [
    { width: 112, opacity: 0.07, color: NEON },
    { width: 88, opacity: 0.09, color: NEON },
    { width: 68, opacity: 0.13, color: NEON },
    { width: 50, opacity: 0.22, color: NEON },
    { width: 38, opacity: 0.4, color: NEON },
    { width: 27, opacity: 1, color: NEON },
    { width: 17, opacity: 0.45, color: WHITE },
    { width: 9, opacity: 1, color: WHITE },
];
const STRIKE_WIDTH = 0.7;
const STRIKE_GLOW = 1.2;
const SURGES = [
    { span: 340, width: 15, opacity: 0.6 },
    { span: 190, width: 20, opacity: 0.9 },
];
const TRAVEL_SECONDS = 2.6;
const REST_SECONDS = 1.2;
const LONGEST_SPAN = 760;
const GAP = PULSE_LENGTH * 2;
const SHOCK_STROKES = [
    { part: "ghost", width: 20, opacity: 0.22, color: NEON },
    { part: "ghost", width: 6, opacity: 0.6, color: NEON },
    { part: "spark", width: 18, opacity: 0.6, color: NEON },
    { part: "spark", width: 5.5, opacity: 1, color: WHITE },
] as const;
const BEAT_BOOST = 0.8;
const RING_BOOST = 1.7;
const SHOCK_BOOST = 1.6;

function stroked(color: string, width: number): Attributes {
    return { fill: "none", stroke: color, "stroke-width": width, "stroke-linejoin": "round", "stroke-opacity": 0 };
}

function repeat<T>(count: number, build: (index: number) => T[]): T[] {
    return Array.from({ length: count }, (_, index) => build(index)).flat();
}

function ringLayers(key: string, boost: number, read: (frame: LogoFrame) => RingState): LogoLayer[] {
    return RING_STROKES.map(({ width, opacity }) => ({
        key: `${key}-${width}`,
        tag: "circle",
        fixed: { ...stroked(NEON, width * boost), cx: LOGO_DISC.cx, cy: LOGO_DISC.cy, r: 0 },
        update: (frame) => {
            const { radius, power } = read(frame);

            return { "stroke-opacity": Math.min(1, opacity * boost * power * frame.life), r: radius };
        },
    }));
}

function shockLayers(key: string, boost: number, read: (frame: LogoFrame) => ShockWave): LogoLayer[] {
    return SHOCK_STROKES.map(({ part, width, opacity, color }) => ({
        key: `${key}-${part}-${width}`,
        tag: "path",
        fixed: { ...stroked(color, width * boost), "stroke-linecap": "round" },
        update: (frame) => {
            const shock = read(frame);
            const power = part === "spark" ? shock.sparkPower : shock.ghostPower;

            return { "stroke-opacity": Math.min(1, opacity * boost) * power * frame.life, d: shock[part] };
        },
    }));
}

const letterLayers: LogoLayer[] = LOGO_LETTERS.map((letter, index) => ({
    key: letter.id,
    tag: "path",
    fixed: { ...stroked(NEON, 13), d: letter.path, fill: LETTERS, "fill-rule": "evenodd", "fill-opacity": 1 },
    update: ({ letters }) => ({ "stroke-opacity": letters[index].neon, "fill-opacity": letters[index].fill }),
}));

const steadyLayers: LogoLayer[] = STEADY_LETTERS.flatMap((letter) =>
    LETTER_BLOOM.map(({ width, opacity }) => ({
        key: `steady-${letter}-${width}`,
        tag: "path" as const,
        fixed: { ...stroked(NEON, width), d: LOGO_LETTERS[letter].path },
        update: ({ letters }: LogoFrame) => ({ "stroke-opacity": opacity * letters[letter].neon }),
    }))
);

const sparkLayers: LogoLayer[] = LOGO_LETTERS.flatMap((letter, index) =>
    STEADY_LETTERS.includes(index)
        ? []
        : LETTER_BLOOM.map(({ width, opacity }) => ({
              key: `spark-${index}-${width}`,
              tag: "path" as const,
              fixed: { ...stroked(NEON, width), d: letter.path },
              update: ({ letters }: LogoFrame) => ({ "stroke-opacity": opacity * letters[index].spark }),
          }))
);

const echoLayers: LogoLayer[] = ECHO.map(({ opacity }, index) => ({
    key: `echo-${index}`,
    tag: "path",
    fixed: stroked(NEON, ECHO_WIDTH),
    update: ({ life, echoes }) => ({ "stroke-opacity": opacity * life, d: echoes[index] }),
}));

const neonLayers: LogoLayer[] = PULSE_NEON.map(({ width, opacity, color }) => ({
    key: `neon-${width}`,
    tag: "path",
    fixed: stroked(color, width),
    update: ({ wave, charge, power }) => ({
        "stroke-opacity": Math.min(1, opacity * (1 + STRIKE_GLOW * charge)) * power,
        "stroke-width": width * (1 + STRIKE_WIDTH * charge),
        d: wave.light,
    }),
}));

const surgeLayers: LogoLayer[] = SURGES.map(({ span, width, opacity }) => ({
    key: `surge-${span}`,
    tag: "path",
    fixed: { ...stroked(WHITE, width), "stroke-dasharray": `${span} ${GAP}` },
    update: ({ wave, life, seconds }) => {
        const progress = Math.min(1, (seconds % (TRAVEL_SECONDS + REST_SECONDS)) / TRAVEL_SECONDS);
        const center = progress * (wave.lightLength + LONGEST_SPAN) - LONGEST_SPAN / 2;

        return {
            "stroke-opacity": progress > 0 && progress < 1 ? opacity * life : 0,
            "stroke-dashoffset": span + GAP - (center - span / 2),
            d: wave.light,
        };
    },
}));

const PLAIN_WAVE: Attributes = { ...stroked(LETTERS, PULSE_WIDTH), "stroke-opacity": 1, d: STILL_WAVE };

const plainWave: LogoLayer = {
    key: "wave",
    tag: "path",
    fixed: PLAIN_WAVE,
    update: ({ wave, life }) => ({ "stroke-opacity": 1 - life, d: wave.line }),
};

export const LOGO_LAYERS: LogoLayer[] = [
    ...letterLayers,
    ...steadyLayers,
    ...sparkLayers,
    ...repeat(4, (index) => ringLayers(`beat-${index}`, BEAT_BOOST, (frame) => frame.beatRings[index])),
    ...repeat(4, (index) => ringLayers(`snap-${index}`, 1, (frame) => frame.snapRings[index])),
    ...repeat(5, (index) => ringLayers(`strike-${index}`, RING_BOOST, (frame) => frame.strikeRings[index])),
    ...echoLayers,
    plainWave,
    ...neonLayers,
    ...surgeLayers,
    ...repeat(2, (index) => shockLayers(`shock-${index}`, 1, (frame) => frame.shocks[index])),
    ...repeat(2, (index) => shockLayers(`strike-shock-${index}`, SHOCK_BOOST, (frame) => frame.strikeShocks[index])),
    ...repeat(2, (index) => shockLayers(`letter-shock-${index}`, 1, (frame) => frame.letterShocks[index])),
];

