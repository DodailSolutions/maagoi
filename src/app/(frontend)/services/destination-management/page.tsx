import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const pillar = SERVICE_PILLARS[2];

export const metadata: Metadata = buildPageMetadata({
  title: "Destination Management & Corporate Offsite Planning India",
  description:
    "Corporate destination management, domestic offsites, international incentive tours across Asia, group flights, hotel contracting, and visa liaison.",
  path: "/services/destination-management",
  image: "/images/event-destination-1.jpg",
});

export default function DestinationManagementPage() {
  return (
    <ServicePageTemplate
      pillar={pillar}
      eyebrow="Pillar 03 • Destination Management"
      heroTitle="Domestic & Asian Corporate Offsites, Incentive Tours & Group Travel"
      heroSubtitle="Policy-compliant corporate travel, group air and hotel contracting, visa documentation liaison, and ground logistics across India and selected Asian destinations."
      defaultEventType="Destination Offsite / Incentive Tour"
      highlights={[
        {
          title: "Itinerary & Cost-Optimized Contracting",
          detail:
            "Tailored corporate itineraries leveraging hotel chain and airline relationships—delivering superior value over fragmented third-party bookings.",
        },
        {
          title: "Visa Liaison & Documentation Support",
          detail:
            "Guided visa documentation and group coordination for international incentive tours and executive delegations.",
        },
        {
          title: "24/7 Corporate Traveler Support",
          detail:
            "Dedicated on-ground tour directors, chartered ground transport, and real-time flight/hotel modification support.",
        },
      ]}
    />
  );
}
