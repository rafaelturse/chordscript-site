import appMessages from "@/content/app.json";
import { SITE_MESSAGES } from "@/content/site";
import type { LanguageCode } from "@/lib/site";

type Catalog = Record<string, Partial<Record<LanguageCode, string>> & { en: string }>;

const CATALOG: Catalog = { ...(appMessages as Catalog), ...SITE_MESSAGES };

export type Translate = (key: string, values?: Record<string, string>) => string;

export function translator(code: LanguageCode): Translate {
    return (key, values = {}) => {
        const message = CATALOG[key];
        if (!message) throw new Error(`Missing message: ${key}`);
        const text = message[code] ?? message.en;
        return Object.entries(values).reduce((result, [name, value]) => result.replaceAll(`{${name}}`, value), text);
    };
}

export function languageName(code: LanguageCode): string {
    const message = CATALOG[`languageName.${code === "pt-BR" ? "ptBR" : code}`];
    return message[code] ?? message.en;
}

export function formatDate(code: LanguageCode, value: string): string {
    try {
        return new Intl.DateTimeFormat(code, { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));
    } catch {
        return value;
    }
}
