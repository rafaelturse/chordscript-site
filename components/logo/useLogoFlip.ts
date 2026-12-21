import { useCallback, useRef } from "react";

const TURN_DEGREES = 1080;

export function useLogoFlip() {
    const box = useRef<HTMLSpanElement>(null);
    const turns = useRef(0);

    const flip = useCallback(() => {
        if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        turns.current += TURN_DEGREES;

        const angle = `${turns.current}deg`;

        box.current.style.transform = `perspective(800px) rotateX(${angle}) rotateY(${angle}) rotateZ(${angle})`;
    }, []);

    return { box, flip };
}
