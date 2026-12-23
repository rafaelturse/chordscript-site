import { ShotFan } from "@/components/ShotFan";
import type { StoreShot } from "@/lib/storeShots";

type StoryBlockProps = {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    shots?: [StoreShot, StoreShot, StoreShot];
};

export function StoryBlock({ eyebrow, title, paragraphs, shots }: StoryBlockProps) {
    return (
        <section className="relative mt-20 overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_50%_110%,var(--color-accent),transparent_70%)] opacity-30"
            />
            <div className="relative mx-auto max-w-3xl">
                <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
                <h2 className="mb-6 text-3xl leading-tight font-bold whitespace-pre-line sm:text-4xl">{title}</h2>
                {paragraphs.map((text) => (
                    <p key={text} className="mt-4 text-lg leading-relaxed text-muted">
                        {text}
                    </p>
                ))}
            </div>
            {shots ? <ShotFan shots={shots} className="relative mx-auto mt-12 max-w-3xl" /> : null}
        </section>
    );
}
