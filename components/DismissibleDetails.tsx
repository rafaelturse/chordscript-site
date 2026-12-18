"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DismissibleDetailsProps = {
    className?: string;
    children: ReactNode;
};

export function DismissibleDetails({ className, children }: DismissibleDetailsProps) {
    const ref = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        const close = (event: Event) => {
            const details = ref.current;
            if (details?.open && !details.contains(event.target as Node)) details.open = false;
        };
        const escape = (event: KeyboardEvent) => {
            if (event.key === "Escape" && ref.current?.open) ref.current.open = false;
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", escape);
        };
    }, []);

    return (
        <details ref={ref} className={className}>
            {children}
        </details>
    );
}
