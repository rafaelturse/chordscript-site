import { randomNoise } from "./motion/randomNoise";

type Section = {
    kind: "groove" | "breakdown" | "build" | "drop";
    beats: number;
    density: number;
    ring: number;
    extraRing: number;
    extraDelay: number;
};

const BPM = 126;

export const BAR_SECONDS = 60 / BPM;

const HALF_BEAT = BAR_SECONDS / 2;
const SECTIONS: Section[] = [
    { kind: "groove", beats: 16, density: 0.7, ring: 0.6, extraRing: 0, extraDelay: HALF_BEAT },
    { kind: "breakdown", beats: 8, density: 0.2, ring: 0.15, extraRing: 0, extraDelay: HALF_BEAT },
    { kind: "build", beats: 8, density: 0.9, ring: 0.45, extraRing: 0, extraDelay: HALF_BEAT },
    { kind: "drop", beats: 32, density: 1.4, ring: 0.95, extraRing: 0.45, extraDelay: HALF_BEAT },
];
const TOTAL_BEATS = SECTIONS.reduce((total, section) => total + section.beats, 0);

const KICK_BANDS = [0, 0, 0.4, 0.6, 0.85, 0.95, 1, 1, 0.8, 0.5, 0, 0];
const BASS_BANDS = [0, 0, 0.3, 0.5, 0.75, 0.6, 0.8, 0.7, 0.6, 0.35, 0, 0];
const HAT_BANDS = [0, 0, 1, 0.85, 0.35, 0.2, 0.15, 0.25, 0.5, 1, 0, 0];

const FLOOR = 0.1;
const ATTACK_SECONDS = 0.018;
const KICK_DECAY = 9;
const HAT_DECAY = 16;
const LEAD_DECAY = 8;
const SNARE_DECAY = 13;
const LEAD_STEPS = 4;
const LEAD_LOOP = 16;
const LEAD_CHANCE = 0.55;
const SWELL_SPEED = 2.2;
const SILENT_BEATS = 1;

function hit(age: number, decay: number): number {
    return age < ATTACK_SECONDS ? age / ATTACK_SECONDS : Math.exp(-decay * (age - ATTACK_SECONDS));
}

function sectionAt(seconds: number): { section: Section; beat: number } {
    let beat = (Math.max(0, seconds) / BAR_SECONDS) % TOTAL_BEATS;

    for (const section of SECTIONS) {
        if (beat < section.beats) {
            return { section, beat };
        }

        beat -= section.beats;
    }

    return { section: SECTIONS[0], beat: 0 };
}

export function phaseAt(seconds: number): Section {
    return sectionAt(seconds).section;
}

function kick(beat: number, band: number): number {
    return KICK_BANDS[band] * hit((beat % 1) * BAR_SECONDS, KICK_DECAY);
}

function pumpedBass(beat: number, band: number): number {
    return BASS_BANDS[band] * Math.sin(Math.PI * (beat % 1)) ** 2;
}

function hat(beat: number, band: number): number {
    return HAT_BANDS[band] * hit(((beat + 0.5) % 1) * BAR_SECONDS, HAT_DECAY);
}

function lead(beat: number, band: number): number {
    const step = Math.floor(beat * LEAD_STEPS);
    const age = (beat * LEAD_STEPS - step) * (BAR_SECONDS / LEAD_STEPS);
    const note = randomNoise(step % LEAD_LOOP, band * 3 + 11);

    return note > LEAD_CHANCE ? note * hit(age, LEAD_DECAY) : 0;
}

function snareRoll(beat: number, beats: number, band: number): number {
    const progress = beat / beats;

    if (beat >= beats - SILENT_BEATS) {
        return 0;
    }

    const perBeat = progress < 0.5 ? 1 : progress < 0.75 ? 2 : 4;
    const step = Math.floor(beat * perBeat);
    const age = ((beat * perBeat - step) * BAR_SECONDS) / perBeat;

    return (0.35 + 0.65 * progress) * (0.6 + 0.4 * randomNoise(step, band + 71)) * hit(age, SNARE_DECAY);
}

function swell(seconds: number, band: number): number {
    return 0.24 + 0.14 * Math.sin(seconds * SWELL_SPEED + band * 0.8);
}

function mix(section: Section, seconds: number, beat: number, band: number): number {
    if (section.kind === "breakdown") {
        return Math.max(swell(seconds, band), 0.45 * lead(beat, band));
    }

    if (section.kind === "build") {
        return snareRoll(beat, section.beats, band);
    }

    if (section.kind === "groove") {
        return Math.max(0.8 * kick(beat, band), 0.45 * pumpedBass(beat, band), 0.5 * hat(beat, band));
    }

    return Math.max(
        kick(beat, band),
        0.75 * pumpedBass(beat, band),
        0.7 * hat(beat, band),
        0.8 * lead(beat, band)
    );
}

export function waveLevel(seconds: number, band: number): number {
    const { section, beat } = sectionAt(seconds);

    return FLOOR + (1 - FLOOR) * mix(section, seconds, beat, band);
}
