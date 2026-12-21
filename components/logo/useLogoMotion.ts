import { useCallback, useEffect, useRef } from "react";
import { NEVER_STRUCK } from "./motion/strike";
import { paintLogo } from "./paintLogo";

const START_DELAY_SECONDS = 0.6;
const LIFE_SECONDS = 0.9;
const MAX_FRAME_SECONDS = 0.064;

export function useLogoMotion() {
    const group = useRef<SVGGElement>(null);
    const state = useRef({ seconds: 0, struck: NEVER_STRUCK });

    useEffect(() => {
        const target = group.current;
        const svg = target?.ownerSVGElement;

        if (!target || !svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        let request = 0;
        let previous = 0;
        let waited = 0;

        const tick = (now: number) => {
            const passed = previous ? Math.min(MAX_FRAME_SECONDS, (now - previous) / 1000) : 0;

            previous = now;
            waited += passed;

            const life = Math.min(1, Math.max(0, waited - START_DELAY_SECONDS) / LIFE_SECONDS);

            if (life > 0) {
                state.current.seconds += passed;
                paintLogo(target, { ...state.current, life });
            }

            request = requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(request);
            previous = 0;

            if (entry.isIntersecting) {
                request = requestAnimationFrame(tick);
            }
        });

        observer.observe(svg);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(request);
        };
    }, []);

    const strike = useCallback(() => {
        state.current.struck = state.current.seconds;
    }, []);

    return { group, strike };
}
