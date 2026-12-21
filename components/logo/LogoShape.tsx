import { createElement } from "react";
import type { LogoLayer } from "./logoLayers";

type LogoShapeProps = {
    layer: LogoLayer;
};

function toProp(name: string): string {
    return name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

export function LogoShape({ layer }: LogoShapeProps) {
    const props = Object.fromEntries(Object.entries(layer.fixed).map(([name, value]) => [toProp(name), value]));

    return createElement(layer.tag, props);
}
