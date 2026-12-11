import type { Metadata } from "next";
import { site } from "@/data/site";
import Section, { SectionHeading } from "@/components/ui/Section";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${site.orgShortName}.`,
};

export default function TermsPage() {
  return (
    <Section>
      <SectionHeading eyebrow="Legal" title="Terms & Conditions" align="left" />
      <Container className="max-w-3xl px-0">
        <div className="space-y-4 text-muted leading-relaxed">
          <p className="rounded-xl border border-app bg-surface-2 px-4 py-3 text-sm">
            <strong className="text-body">Placeholder:</strong> This is a template.
            Replace it with reviewed terms before publishing.
          </p>
          <p>
            By using this website you agree to use it for lawful purposes only.
            Information on support programmes is provided for guidance; services
            are delivered according to individual needs and available resources,
            and nothing here constitutes a guarantee of any service.
          </p>
          <p>
            The chatbot provides general information retrieved from an approved
            knowledge base. It does not provide medical diagnosis or prescriptions.
            In an emergency, seek immediate medical care.
          </p>
          <p>
            Donations and Zakat are handled transparently, with Zakat kept
            separate from general funds.
          </p>
        </div>
      </Container>
    </Section>
  );
}
