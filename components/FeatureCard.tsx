import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type FeatureCardProps = {
    icon: LucideIcon;
    title: string;
    text: string;
    children?: ReactNode;
};

export function FeatureCard({ icon: Icon, title, text, children }: FeatureCardProps) {
    return (
        <article className="relative w-full overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/50">
            <Icon
                aria-hidden
                size={150}
                strokeWidth={1}
                className="pointer-events-none absolute -end-8 -top-8 text-accent/[0.07]"
            />
            <span className="relative mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent/5 text-accent ring-1 ring-accent/30">
                <Icon aria-hidden size={28} strokeWidth={1.75} />
            </span>
            <h3 className="relative mb-2 text-xl font-bold">{title}</h3>
            <p className="relative leading-relaxed text-muted">{text}</p>
            {children ? <div className="relative mt-5">{children}</div> : null}
        </article>
    );
}
