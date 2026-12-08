import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy & Analytics Consent",
  description:
    "How Maagoi India Private Limited handles corporate enquiry data, confidentiality, and optional website analytics consent.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-ivory-50">
        <Container>
          <Breadcrumbs items={[{ name: "Privacy", url: "/privacy" }]} />
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Privacy Policy & Analytics Consent
          </h1>
        </Container>
      </section>

      <section className="bg-ivory-100 py-14 sm:py-20">
        <Container>
          <div className="prose max-w-3xl space-y-6 text-sm leading-relaxed text-ink-600 sm:text-base">
            <p>
              {COMPANY.legalName} (&ldquo;Maagoi India&rdquo;) respects the confidentiality of
              all corporate enquiries, RFPs, and attendee data shared through{" "}
              <span className="font-medium text-navy-900">maagoi.com</span>.
            </p>
            <h2 className="font-heading text-xl font-semibold text-navy-900">
              1. Corporate Enquiry Information
            </h2>
            <p>
              Details submitted via our proposal forms (name, company, corporate email, phone,
              event scope, and budget range) are used strictly to prepare event proposals,
              coordinate logistics, and communicate with your authorized team. We never sell or
              rent client contact details to third parties.
            </p>
            <h2 className="font-heading text-xl font-semibold text-navy-900">
              2. Analytics & Consent Controls
            </h2>
            <p>
              Optional Google Analytics 4 / Google Tag Manager measurement scripts are loaded
              only after you explicitly select &ldquo;Accept Analytics&rdquo; in our consent
              prompt. You can clear your browser&apos;s local storage key{" "}
              <code>maagoi_analytics_consent</code> at any time to reset your preference.
            </p>
            <h2 className="font-heading text-xl font-semibold text-navy-900">
              3. Contact for Data Requests
            </h2>
            <p>
              For data access or deletion requests, email{" "}
              <a href={`mailto:${COMPANY.contact.emails.events}`} className="text-navy-900 underline">
                {COMPANY.contact.emails.events}
              </a>{" "}
              or write to {COMPANY.address.full}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
