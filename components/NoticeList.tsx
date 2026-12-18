import { Ban, Globe, Lock, Wallet, type LucideIcon } from "lucide-react";
import type { Translate } from "@/lib/i18n";

type Notice = {
    icon: LucideIcon;
    title: string;
    text: string;
};

const NOTICES: Notice[] = [
    { icon: Ban, title: "onboarding.noAdsTitle", text: "onboarding.noAdsText" },
    { icon: Wallet, title: "onboarding.oneTimeTitle", text: "onboarding.oneTimeText" },
    { icon: Globe, title: "onboarding.offlineTitle", text: "onboarding.offlineText" },
    { icon: Lock, title: "onboarding.noServersTitle", text: "onboarding.noServersText" },
];

type NoticeListProps = {
    t: Translate;
};

export function NoticeList({ t }: NoticeListProps) {
    return (
        <ul className="mx-auto flex max-w-xl flex-col gap-5 text-start">
            {NOTICES.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                    <Icon aria-hidden size={22} className="shrink-0 text-accent" />
                    <div>
                        <p className="font-semibold">{t(title)}</p>
                        <p className="text-sm leading-snug text-muted">{t(text)}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
