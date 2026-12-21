import { logoFrame, type LogoState } from "./logoFrame";
import { LOGO_LAYERS } from "./logoLayers";

const OPACITY = "stroke-opacity";

export function paintLogo(group: SVGGElement, state: LogoState) {
    const frame = logoFrame(state);

    LOGO_LAYERS.forEach((layer, index) => {
        const element = group.children[index];
        const next = layer.update(frame);
        const hidden = next[OPACITY] === 0 && next["fill-opacity"] === undefined;

        if (hidden && element.getAttribute(OPACITY) === "0") {
            return;
        }

        Object.entries(next).forEach(([name, value]) => {
            const text = typeof value === "number" ? String(Math.round(value * 1000) / 1000) : value;

            if (element.getAttribute(name) !== text) {
                element.setAttribute(name, text);
            }
        });
    });
}
