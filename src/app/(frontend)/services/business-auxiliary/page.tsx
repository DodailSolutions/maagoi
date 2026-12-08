import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const pillar = SERVICE_PILLARS[4];

export const metadata: Metadata = buildPageMetadata({
  title: "Business Auxiliary & Corporate Procurement Support Services",
  description:
    "Single-vendor corporate procurement support for consumables, corporate gifting, festival decor, wellness, and office support services in Hyderabad and India.",
  path: "/services/business-auxiliary",
  image: "/images/event-corporate-1.jpg",
});

export default function BusinessAuxiliaryPage() {
  return (
    <ServicePageTemplate
      pillar={pillar}
      eyebrow="Pillar 05 • Business Auxiliary Services"
      heroTitle="Single-Window Corporate Procurement & Business Support"
      heroSubtitle="Eliminate slow multi-vendor onboarding for recurring consumables, festive gifting, office celebrations, and facility support through one GST-compliant corporate intermediary."
      defaultEventType="Business Auxiliary / Procurement"
      highlights={[
        {
          title: "Procurement Simplification",
          detail:
            "Large enterprises face lengthy vendor creation cycles for miscellaneous spends. Maagoi fulfills diverse categories under one approved vendor code.",
        },
        {
          title: "Consumables, Gifting & Office Occasions",
          detail:
            "From stationery, housekeeping, and electrical supplies to Diwali hampers, milestone cakes, flowers, and office festival decor.",
        },
        {
          title: "Transparent Service-Fee Billing",
          detail:
            "Clean documentation, itemized GST invoicing, and dependable fulfillment for Administration and Procurement departments.",
        },
      ]}
    />
  );
}
