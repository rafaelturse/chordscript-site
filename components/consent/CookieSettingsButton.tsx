"use client";

import { openConsent } from "@/lib/consent";

type CookieSettingsButtonProps = {
    label: string;
};

export function CookieSettingsButton({ label }: CookieSettingsButtonProps) {
    return (
        <button type="button" onClick={openConsent} className="cursor-pointer hover:text-ink">
            {label}
        </button>
    );
}
