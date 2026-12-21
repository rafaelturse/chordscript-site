import { LOGO_DISC } from "./logoGeometry";
import { SNAP_ATTACK_SECONDS, snapEvent } from "./peakSnap";
import { BAR_SECONDS, phaseAt } from "../electronicPhase";

export type RingState = {
    radius: number;
    power: number;
};

const RING_SECONDS = 1.1;
const START_RADIUS = 24;
const RING_OPACITY = 0.85;

export function ringAt(age: number): RingState {
    const ratio = age / RING_SECONDS;

    if (ratio < 0 || ratio >= 1) {
        return { radius: START_RADIUS, power: 0 };
    }

    const progress = 1 - (1 - ratio) ** 3;

    return {
        radius: START_RADIUS + (LOGO_DISC.r - START_RADIUS) * progress,
        power: RING_OPACITY * (1 - progress),
    };
}

export function snapRing(seconds: number, snapper: number, slotsAgo: number): RingState {
    const event = snapEvent(seconds, snapper, slotsAgo);

    return ringAt(event ? event.age - SNAP_ATTACK_SECONDS : -1);
}

export function beatRing(seconds: number, barsAgo: number, extra: boolean): RingState {
    const start = (Math.floor(seconds / BAR_SECONDS) - barsAgo) * BAR_SECONDS;

    if (start < 0) {
        return ringAt(-1);
    }

    const phase = phaseAt(start + BAR_SECONDS / 2);
    const ring = ringAt(seconds - start - (extra ? phase.extraDelay : 0));

    return { radius: ring.radius, power: ring.power * (extra ? phase.extraRing : phase.ring) };
}
