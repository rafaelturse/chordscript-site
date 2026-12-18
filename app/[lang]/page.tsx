import { PageFrame } from "@/components/SiteShell";
import { HomeContent } from "@/components/pages/HomeContent";
import { pageMetadata } from "@/lib/metadata";
import { localizedParams, resolveLanguage } from "@/lib/route";

export function generateStaticParams() {
    return localizedParams();
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
    return pageMetadata(await resolveLanguage(params), "home");
}

export default async function Page({ params }: PageProps<"/[lang]">) {
    const code = await resolveLanguage(params);

    return (
        <PageFrame code={code} page="home">
            <HomeContent code={code} />
        </PageFrame>
    );
}
