import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const FILES = [
    "src/core/i18n/messages/app/onboarding.ts",
    "src/core/i18n/messages/about/aboutFeatures.ts",
    "src/core/i18n/messages/about/terms.ts",
    "src/core/i18n/messages/common/universal.ts",
    "src/core/i18n/messages/settings/missingChordsReport.ts",
];

const FEATURES = ["library", "playlists", "transpose", "autoScroll", "diagrams", "tuner", "metronome", "fifths", "media"];

const LANGUAGE_KEYS = ["en", "ptBR", "es", "fr", "it", "de", "nl", "pl", "ro", "sv", "nb", "da", "fi", "el", "ru", "uk", "he", "ja", "ko", "zh", "tl"];

const KEYS = [
    "onboarding.welcomeText",
    "onboarding.offlineTitle",
    "onboarding.offlineText",
    "onboarding.noAdsTitle",
    "onboarding.noAdsText",
    "onboarding.noServersTitle",
    "onboarding.noServersText",
    "missingChordsReport.section",
    "missingChordsReport.label",
    "terms.permissionsTitle",
    "terms.permissionsBody",
    "terms.thirdTitle",
    "terms.thirdBody",
    ...FEATURES.flatMap((id) => [`aboutFeatures.${id}.title`, `aboutFeatures.${id}.description`]),
    ...LANGUAGE_KEYS.map((code) => `languageName.${code}`),
];

type Group = Record<string, Record<string, string>>;

const appRoot = resolve(process.argv[2] ?? "../chordscript");
const require = createRequire(join(appRoot, "package.json"));
const ts = require("typescript");

function loadGroup(file: string): Group {
    const source = readFileSync(join(appRoot, file), "utf8");
    const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
    const exported: Record<string, Group> = {};
    new Function("exports", "require", outputText)(exported, () => ({ defineMessages: (messages: Group) => messages }));
    return Object.assign({}, ...Object.values(exported));
}

const all: Group = Object.assign({}, ...FILES.map(loadGroup));
const picked: Group = {};

for (const key of KEYS) {
    if (!all[key]) throw new Error(`Missing app message: ${key}`);
    picked[key] = all[key];
}

writeFileSync(new URL("../content/app.json", import.meta.url), JSON.stringify(picked, null, 2) + "\n");
console.log(`Synced ${Object.keys(picked).length} messages from ${appRoot}`);
