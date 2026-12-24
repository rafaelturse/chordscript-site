import {
    ScrollText,
    ArrowDown,
    ArrowDownUp,
    ArrowDownAZ,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Bluetooth,
    BookOpen,
    BookOpenText,
    ChevronsDown,
    ChevronsUp,
    Clock,
    Cloud,
    Copy,
    CornerDownLeft,
    DatabaseBackup,
    Drum,
    FileMusic,
    GalleryHorizontal,
    Gauge,
    Guitar,
    House,
    Keyboard,
    Library,
    ListMusic,
    ListOrdered,
    Lock,
    Metronome,
    Mic,
    MicVocal,
    Music,
    Music2,
    Orbit,
    Palette,
    PanelsTopLeft,
    Pin,
    Pipette,
    RefreshCw,
    Repeat,
    Search,
    Share2,
    SkipForward,
    Space,
    Tags,
    TextSearch,
    UsersRound,
    type LucideIcon,
} from "lucide-react";
import type { IconCard } from "@/components/IconCardGrid";
import type { OrganizeItem } from "@/components/OrganizeGrid";

export const FRONTS_LEAD = 2;

export const FRONTS: IconCard[] = [
    { id: "chords", icon: Guitar },
    { id: "sheets", icon: FileMusic },
    { id: "lyrics", icon: MicVocal },
    { id: "tabs", icon: ListMusic },
    { id: "records", icon: Mic },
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
    { id: "strumming", icon: ArrowDownUp },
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
    { id: "scrollChart", icon: ScrollText },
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

export const BAND: { id: string; icon: LucideIcon }[] = [
    { id: "harmony", icon: Guitar },
    { id: "melody", icon: Music },
];

export const BAND_HIGHLIGHT: { id: string; icon: LucideIcon } = { id: "rhythm", icon: Drum };
