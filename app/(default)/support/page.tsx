import { PageFrame } from "@/components/SiteShell";
import { SupportContent } from "@/components/pages/SupportContent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "support");

export default function Page() {
    return (
        <PageFrame code="en" page="support">
            <SupportContent code="en" />
        </PageFrame>
    );
}
