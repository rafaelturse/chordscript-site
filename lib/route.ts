import { notFound } from "next/navigation";
import { DEFAULT_LANGUAGE, LANGUAGE_CODES, languageFromPath, languagePath, type LanguageCode } from "@/lib/site";

export function localizedParams(): { lang: string }[] {
    return LANGUAGE_CODES.filter((code) => code !== DEFAULT_LANGUAGE).map((code) => ({ lang: languagePath(code) }));
}

export async function resolveLanguage(params: Promise<{ lang: string }>): Promise<LanguageCode> {
    const { lang } = await params;
    const code = languageFromPath(lang);
    if (!code) notFound();
    return code;
}
