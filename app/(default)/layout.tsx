import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";

export default function DefaultLayout({ children }: { children: ReactNode }) {
    return <SiteShell code="en">{children}</SiteShell>;
}
