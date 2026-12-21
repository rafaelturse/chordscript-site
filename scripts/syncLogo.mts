import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SOURCE = "src/components/brand/vector";

const FILES = [
    "letterContour",
    "letterEvent",
    "letterFault",
    "letterOutlines",
    "letterShock",
    "logoGeometry",
    "neonPower",
    "peakSnap",
    "pulseWave",
    "randomNoise",
    "ringMotion",
    "shockWave",
    "steadyLetters",
    "strike",
];

const appRoot = resolve(process.argv[2] ?? "../chordscript");

for (const file of FILES) {
    const source = readFileSync(join(appRoot, SOURCE, `${file}.ts`), "utf8")
        .replace(/^ *"worklet";\n\n?/gm, "")
        .replace('"./pulsePhase"', '"../electronicPhase"');

    writeFileSync(new URL(`../components/logo/motion/${file}.ts`, import.meta.url), source);
}

console.log(`Synced ${FILES.length} logo files from ${appRoot}`);
