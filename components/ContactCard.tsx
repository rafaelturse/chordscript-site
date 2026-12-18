import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ContactCardProps = {
    href: string;
    icon: ReactNode;
    label: string;
    value: string;
    external?: boolean;
};

export function ContactCard({ href, icon, label, value, external }: ContactCardProps) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
        >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                {icon}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-sm text-muted">{label}</span>
                <span className="block truncate font-semibold">{value}</span>
            </span>
            <ArrowUpRight
                aria-hidden
                size={20}
                className="shrink-0 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100"
            />
        </a>
    );
}
