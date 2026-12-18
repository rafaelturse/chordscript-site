import {
    BookOpen,
    DatabaseBackup,
    Drum,
    FileMusic,
    Gauge,
    Guitar,
    ListMusic,
    ListOrdered,
    Metronome,
    MicVocal,
    Music2,
    Orbit,
    PanelsTopLeft,
    Repeat,
    Search,
} from "lucide-react";
import type { IconCard } from "@/components/IconCardGrid";

export const FRONTS: IconCard[] = [
    { id: "chords", icon: Guitar },
    { id: "lyrics", icon: MicVocal },
    { id: "tabs", icon: ListMusic },
    { id: "sheets", icon: FileMusic },
];

export const TOOLS: IconCard[] = [
    { id: "tuner", icon: Gauge },
    { id: "metronome", icon: Metronome },
    { id: "sequencer", icon: Drum },
    { id: "loops", icon: Repeat },
];

export const PRACTICE: IconCard[] = [
    { id: "dictionary", icon: BookOpen },
    { id: "scales", icon: Music2 },
    { id: "fifths", icon: Orbit },
];

export const ORGANIZE: IconCard[] = [
    { id: "interface", icon: PanelsTopLeft },
    { id: "search", icon: Search },
    { id: "playlists", icon: ListOrdered },
    { id: "backups", icon: DatabaseBackup },
];
