import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClientPortalWorkspace } from "@/components/sections/ClientPortalWorkspace";

export const metadata: Metadata = {
  title: "Client E-Office & Proposal Portal",
  description:
    "Review Maagoi India corporate event proposals, sign approvals with cryptographic audit trails, submit change requests, and manage project documents.",
  robots: { index: false, follow: false },
};

export default async function ClientPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; email?: string }>;
}) {
  const params = await searchParams;

  return (
    <section className="min-h-[80vh] bg-ivory-100 py-14 sm:py-20">
      <Container>
        <div className="mb-10">
          <SectionHeading
            eyebrow="Maagoi E-Office"
            title="Client Proposal, E-Signature & File Portal"
            description="Review your event proposal, execute legally timestamped approvals, submit scope change requests, and exchange project documents securely."
          />
        </div>

        <ClientPortalWorkspace
          initialRef={params.ref || ""}
          initialEmail={params.email || ""}
        />
      </Container>
    </section>
  );
}
