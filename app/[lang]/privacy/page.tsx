import { PageFrame } from "@/components/SiteShell";
import { PrivacyContent } from "@/components/pages/PrivacyContent";
import { pageMetadata } from "@/lib/metadata";
import { localizedParams, resolveLanguage } from "@/lib/route";

export function generateStaticParams() {
    return localizedParams();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
    return pageMetadata(await resolveLanguage(params), "privacy");
}

export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
    const code = await resolveLanguage(params);

    return (
        <PageFrame code={code} page="privacy">
            <PrivacyContent code={code} />
        </PageFrame>
    );
}
