import { PageFrame } from "@/components/SiteShell";
import { SupportContent } from "@/components/pages/SupportContent";
import { pageMetadata } from "@/lib/metadata";
import { localizedParams, resolveLanguage } from "@/lib/route";

export function generateStaticParams() {
    return localizedParams();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/support">) {
    return pageMetadata(await resolveLanguage(params), "support");
}

export default async function Page({ params }: PageProps<"/[lang]/support">) {
    const code = await resolveLanguage(params);

    return (
        <PageFrame code={code} page="support">
            <SupportContent code={code} />
        </PageFrame>
    );
}
