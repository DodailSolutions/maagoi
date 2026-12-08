import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const pillar = SERVICE_PILLARS[0];

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Event Management Services in India & Hyderabad",
  description:
    "Full-service corporate event management for annual days, award nights, product launches, dealer meets, family days, and team building across Hyderabad and India.",
  path: "/services/corporate-events",
  image: "/images/event-gala-1.jpg",
});

export default function CorporateEventsPage() {
  return (
    <ServicePageTemplate
      pillar={pillar}
      eyebrow="Pillar 01 • Corporate Event Management"
      heroTitle="Corporate Event Production Built for Enterprise Precision"
      heroSubtitle="From 800-delegate annual day galas and award ceremonies to product launches, sales conferences, and structured team building—executed end-to-end."
      defaultEventType="Corporate Annual Day / Gala"
      highlights={[
        {
          title: "Pre-Event Concept & Technical Architecture",
          detail:
            "Theme design, venue contracting, stage and LED fabrication, AV technical riders, and brand-aligned celebrity or emcee curation.",
        },
        {
          title: "On-Site Showflow & VIP Hospitality",
          detail:
            "Dedicated show-callers, real-time cue management, guest registration, security coordination, and redundant AV backups.",
        },
        {
          title: "Post-Event Audit & Reconciliation",
          detail:
            "Delegate attendance tracking, highlight documentation, and GST-compliant financial closure for corporate procurement.",
        },
      ]}
    />
  );
}
