import { PageFrame } from "@/components/SiteShell";
import { HomeContent } from "@/components/pages/HomeContent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "home");

export default function Page() {
    return (
        <PageFrame code="en" page="home">
            <HomeContent code="en" />
        </PageFrame>
    );
}
