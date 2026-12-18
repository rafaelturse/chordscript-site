import type { LanguageCode } from "@/lib/site";

export type Message = Record<LanguageCode, string>;

export type Messages = Record<string, Message>;
