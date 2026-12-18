"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onConsentOpen, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

type ConsentBannerProps = {
    text: string;
    accept: string;
    decline: string;
    privacyLabel: string;
    privacyHref: string;
};

export function ConsentBanner({ text, accept, decline, privacyLabel, privacyHref }: ConsentBannerProps) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (readConsent() === null) setVisible(true);
        return onConsentOpen(() => setVisible(true));
    }, []);

    if (!visible) return null;

    const choose = (choice: ConsentChoice) => {
        saveConsent(choice);
        setVisible(false);
    };

    return (
        <div role="dialog" aria-live="polite" className="fixed inset-x-0 bottom-0 z-50 p-4">
            <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-line bg-surface p-4 text-sm shadow-xl sm:flex-row sm:items-center">
                <p className="flex-1 leading-relaxed text-muted">
                    {text}{" "}
                    <Link href={privacyHref} className="text-accent underline-offset-2 hover:underline">
                        {privacyLabel}
                    </Link>
                </p>
                <div className="flex shrink-0 gap-2">
                    <button
                        type="button"
                        onClick={() => choose("denied")}
                        className="cursor-pointer rounded-full border border-line px-4 py-2 text-ink hover:bg-bg"
                    >
                        {decline}
                    </button>
                    <button
                        type="button"
                        onClick={() => choose("granted")}
                        className="cursor-pointer rounded-full bg-accent px-4 py-2 font-semibold text-white hover:opacity-90"
                    >
                        {accept}
                    </button>
                </div>
            </div>
        </div>
    );
}
