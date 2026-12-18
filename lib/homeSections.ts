import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    ChevronsDown,
    ChevronsUp,
    CornerDownLeft,
    Space,
    type LucideIcon,
    Bluetooth,
    BookOpenText,
    Keyboard,
    SkipForward,
    Copy,
    Library,
    Share2,
    UsersRound,
    ArrowDownAZ,
    BookOpen,
    Clock,
    Cloud,
    GalleryHorizontal,
    House,
    Lock,
    Palette,
    Pin,
    Pipette,
    RefreshCw,
    Tags,
    TextSearch,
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
import type { OrganizeItem } from "@/components/OrganizeGrid";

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

export const ORGANIZE: OrganizeItem[] = [
    {
        id: "interface",
        icon: PanelsTopLeft,
        chips: [
            { id: "themes", icon: Palette },
            { id: "colors", icon: Pipette },
            { id: "transitions", icon: GalleryHorizontal },
            { id: "home", icon: House },
        ],
    },
    {
        id: "search",
        icon: Search,
        chips: [
            { id: "content", icon: TextSearch },
            { id: "az", icon: ArrowDownAZ },
            { id: "byChord", icon: Guitar },
        ],
    },
    {
        id: "playlists",
        icon: ListOrdered,
        chips: [
            { id: "inOrder", icon: ListOrdered },
            { id: "colorTags", icon: Tags },
            { id: "pinned", icon: Pin },
        ],
    },
    {
        id: "backups",
        icon: DatabaseBackup,
        chips: [
            { id: "encrypted", icon: Lock },
            { id: "automatic", icon: Clock },
            { id: "live", icon: RefreshCw },
            { id: "drive", icon: Cloud },
        ],
    },
    {
        id: "profiles",
        icon: UsersRound,
        chips: [
            { id: "profileLook", icon: Palette },
            { id: "separateLibrary", icon: Library },
            { id: "copyContent", icon: Copy },
            { id: "sharedProfile", icon: Share2 },
        ],
    },
];

export const PEDAL_CHIPS: { id: string; icon: LucideIcon }[] = [
    { id: "anyPedal", icon: Bluetooth },
    { id: "pageTurn", icon: BookOpenText },
    { id: "nextSong", icon: SkipForward },
    { id: "keyboard", icon: Keyboard },
];

export const PEDAL_MODES: [LucideIcon, LucideIcon][] = [
    [ChevronsUp, ChevronsDown],
    [ArrowLeft, ArrowRight],
    [ArrowUp, ArrowDown],
    [Space, CornerDownLeft],
];
