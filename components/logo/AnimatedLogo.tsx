"use client";

import { useId } from "react";
import { LOGO_LAYERS } from "./logoLayers";
import { LogoShape } from "./LogoShape";
import { LOGO_DISC, LOGO_VIEW_BOX } from "./motion/logoGeometry";
import { useLogoFlip } from "./useLogoFlip";
import { useLogoMotion } from "./useLogoMotion";

type AnimatedLogoProps = {
    label: string;
    className?: string;
};

export function AnimatedLogo({ label, className }: AnimatedLogoProps) {
    const clip = useId();
    const { group, strike } = useLogoMotion();
    const { box, flip } = useLogoFlip();

    const press = () => {
        flip();
        strike();
    };

    return (
        <button type="button" onClick={press} aria-label={label} className={`cursor-pointer rounded-full ${className ?? ""}`}>
            <span
                ref={box}
                className="block transition-transform duration-[1800ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]"
            >
                <svg viewBox={LOGO_VIEW_BOX} aria-hidden className="block size-full">
                    <defs>
                        <clipPath id={clip}>
                            <circle cx={LOGO_DISC.cx} cy={LOGO_DISC.cy} r={LOGO_DISC.r} />
                        </clipPath>
                    </defs>
                    <circle cx={LOGO_DISC.cx} cy={LOGO_DISC.cy} r={LOGO_DISC.r} fill="var(--logo-disc)" />
                    <g ref={group} clipPath={`url(#${clip})`}>
                        {LOGO_LAYERS.map((layer) => (
                            <LogoShape key={layer.key} layer={layer} />
                        ))}
                    </g>
                </svg>
            </span>
        </button>
    );
}
