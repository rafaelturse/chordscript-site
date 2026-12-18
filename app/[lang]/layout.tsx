import { SiteShell } from "@/components/SiteShell";
import { localizedParams, resolveLanguage } from "@/lib/route";

export const dynamicParams = false;

export function generateStaticParams() {
    return localizedParams();
}

export default async function LocalizedLayout({ children, params }: LayoutProps<"/[lang]">) {
    const code = await resolveLanguage(params);
    return <SiteShell code={code}>{children}</SiteShell>;
}
