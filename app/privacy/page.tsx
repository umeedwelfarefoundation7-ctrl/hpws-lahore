import type { Metadata } from "next";
import { site } from "@/data/site";
import Section, { SectionHeading } from "@/components/ui/Section";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.orgShortName}.`,
};

export default function PrivacyPage() {
  return (
    <Section>
      <SectionHeading eyebrow="Legal" title="Privacy Policy" align="left" />
      <Container className="max-w-3xl px-0">
        <div className="space-y-4 text-muted leading-relaxed">
          <p className="rounded-xl border border-app bg-surface-2 px-4 py-3 text-sm">
            <strong className="text-body">Placeholder:</strong> This is a template
            privacy policy. Replace it with a reviewed policy before publishing.
          </p>
          <p>
            {site.orgFullName} ({site.orgShortName}) respects the privacy of
            patients, families, donors and visitors. We collect only the
            information needed to provide our services and to respond to
            enquiries.
          </p>
          <p>
            Patient stories and any personal or medical information are published
            only with explicit, documented consent. We do not sell personal data.
            Contributions are processed directly through your bank; this website
            does not store payment card details.
          </p>
          <p>
            Theme and non-sensitive interface preferences may be stored in your
            browser&apos;s local storage to improve your experience.
          </p>
        </div>
      </Container>
    </Section>
  );
}
