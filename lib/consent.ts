import { CONSENT_KEY, CONSENT_OPEN_EVENT } from "@/lib/analytics";

export type ConsentChoice = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;

export function readConsent(): ConsentChoice | null {
    try {
        const value = localStorage.getItem(CONSENT_KEY);
        return value === "granted" || value === "denied" ? value : null;
    } catch {
        return null;
    }
}

export function saveConsent(choice: ConsentChoice): void {
    try {
        localStorage.setItem(CONSENT_KEY, choice);
    } catch {}
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    gtag?.("consent", "update", { analytics_storage: choice });
}

export function openConsent(): void {
    window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

export function onConsentOpen(listener: () => void): () => void {
    window.addEventListener(CONSENT_OPEN_EVENT, listener);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, listener);
}
