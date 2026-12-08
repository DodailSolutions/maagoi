import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const pillar = SERVICE_PILLARS[1];

export const metadata: Metadata = buildPageMetadata({
  title: "MICE Event Management Company in India & Hyderabad",
  description:
    "End-to-end MICE management for corporate meetings, incentive travel, conferences, exhibitions, dealer meets, delegate registration, and venue sourcing.",
  path: "/services/mice-management",
  image: "/images/mice-event.jpg",
});

export default function MiceManagementPage() {
  return (
    <ServicePageTemplate
      pillar={pillar}
      eyebrow="Pillar 02 • MICE Management"
      heroTitle="Meetings, Incentives, Conferences & Exhibitions at Enterprise Scale"
      heroSubtitle="Single-window MICE execution combining convention venue sourcing, delegate registration, multi-city travel, exhibition fabrication, and on-site command."
      defaultEventType="MICE Conference / Convention"
      highlights={[
        {
          title: "Delegate & Registration Operations",
          detail:
            "Structured RSVP workflows, badge issuance, helpdesks, airport meet-and-greet, and multi-hotel room block allocation.",
        },
        {
          title: "Exhibition & Dealer Summit Fabrication",
          detail:
            "Custom trade-show stalls, product experience zones, plenary staging, and breakout room AV across HICC, HITEX, and national venues.",
        },
        {
          title: "Incentive & Channel Loyalty Programs",
          detail:
            "High-impact domestic and Asian incentive programs uniting sales leaders and dealer networks with seamless hospitality.",
        },
      ]}
    />
  );
}
