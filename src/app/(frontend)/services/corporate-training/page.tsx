import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const pillar = SERVICE_PILLARS[3];

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Training Services | Leadership, Soft Skills & Tech",
  description:
    "Custom corporate training programs in leadership, soft skills, business development, technology upskilling, and information security across India.",
  path: "/services/corporate-training",
  image: "/images/event-conference-1.jpg",
});

export default function CorporateTrainingPage() {
  return (
    <ServicePageTemplate
      pillar={pillar}
      eyebrow="Pillar 04 • Corporate Training Services"
      heroTitle="Level Up Your Workforce With Custom Corporate Training"
      heroSubtitle="Maagoi India delivers instructor-led workshops, online sessions, and residential offsite training across Business Development, Soft Skills, Technology, Information Security, Industry Certifications (Lean Six Sigma, Project Management), and Executive Leadership."
      defaultEventType="Corporate Training Program"
      highlights={[
        {
          title: "Training Needs Analysis & Custom Design",
          detail:
            "Programs scoped around your team's role competencies, industry regulations, and measurable business outcomes.",
        },
        {
          title: "Technical, Security & Leadership Tracks",
          detail:
            "Specialized facilitation across executive leadership, enterprise sales, software/tech upskilling, and information security awareness.",
        },
        {
          title: "Residential Offsite Integration",
          detail:
            "Pair multi-day training workshops seamlessly with Maagoi's venue sourcing, accommodation, and team-building hospitality.",
        },
      ]}
    />
  );
}
