import { PageFrame } from "@/components/SiteShell";
import { PrivacyContent } from "@/components/pages/PrivacyContent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "privacy");

export default function Page() {
    return (
        <PageFrame code="en" page="privacy">
            <PrivacyContent code="en" />
        </PageFrame>
    );
}
