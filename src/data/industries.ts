export interface IndustryVertical {
  slug: string;
  name: string;
  summary: string;
  typicalPrograms: string[];
  complianceFocus: string;
}

export const INDUSTRIES: IndustryVertical[] = [
  {
    slug: "it-technology",
    name: "IT & Technology",
    summary:
      "Supporting Global Capability Centres (GCCs), SaaS enterprises, and IT services firms across HITEC City, Gachibowli, Bengaluru, and Pune.",
    typicalPrograms: [
      "Annual Day Celebrations & Tech Townhalls",
      "Hackathons, Developer Summits & Leadership Offsites",
      "Corporate Family Days & Hybrid Team Engagement",
    ],
    complianceFocus: "Strict SLA adherence, info-sec training support, and GST-compliant single-vendor billing.",
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals & Biotechnology",
    summary:
      "Serving Hyderabad's Genome Valley and national life-sciences leaders with precision medical conferences and sales meets.",
    typicalPrograms: [
      "National Sales & Cycle Meetings",
      "Scientific Symposia & Advisory Board Meetings",
      "Incentive Travel & Doctor Engagement Programs",
    ],
    complianceFocus: "Audit-ready financial documentation, transparent invoicing, and disciplined hospitality protocols.",
  },
  {
    slug: "fmcg",
    name: "FMCG & Consumer Goods",
    summary:
      "High-energy dealer conventions, distributor incentive tours, and retail product launches across India.",
    typicalPrograms: [
      "Pan-India Dealer & Distributor Meets",
      "New SKU Product Launches & Trade Exhibitions",
      "Domestic & Asian Incentive Tours",
    ],
    complianceFocus: "Multi-city travel & rail/air logistics with tiered VIP and regional dealer hospitality.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing, Steel & Engineering",
    summary:
      "Plant inaugurations, safety milestones, annual worker-family celebrations, and B2B industrial expos.",
    typicalPrograms: [
      "Plant Inaugurations & Foundation Day Events",
      "Exhibition Pavilions & Industrial Trade Shows",
      "Workforce Safety & Soft Skills Training",
    ],
    complianceFocus: "On-site safety protocols, statutory compliance, and rugged on-ground production.",
  },
  {
    slug: "banking-finance",
    name: "Banking, Financial Services & Insurance",
    summary:
      "Executive leadership conclaves, top-performer reward galas, and compliance-focused corporate training.",
    typicalPrograms: [
      "Annual Recognition & Award Nights",
      "Regional Branch Manager Conferences",
      "Executive Development & Incentive Trips",
    ],
    complianceFocus: "High-touch hospitality, confidential VIP handling, and audit-compliant procurement.",
  },
  {
    slug: "government",
    name: "Government & Public Sector (PSU)",
    summary:
      "Civic summits, public-sector conventions, cultural showcases, and official protocol-driven events.",
    typicalPrograms: [
      "Civic & State-Level Conferences",
      "PSU Annual Meets & Exhibition Stalls",
      "Protocol-Compliant Hospitality & Stage Production",
    ],
    complianceFocus: "Transparent documentation, statutory compliance, and disciplined timeline execution.",
  },
  {
    slug: "education",
    name: "Education & Academic Institutions",
    summary:
      "Convocations, academic conferences, leadership summits, and institutional milestone celebrations.",
    typicalPrograms: [
      "Annual Convocations & Academic Conclaves",
      "Faculty Development & Leadership Workshops",
      "Educational Tours & Institutional Events",
    ],
    complianceFocus: "Large-crowd logistics, campus safety, and structured audio-visual production.",
  },
  {
    slug: "healthcare",
    name: "Healthcare & Hospital Networks",
    summary:
      "Medical conferences, hospital network launches, doctor recognition galas, and staff wellness programs.",
    typicalPrograms: [
      "Continuing Medical Education (CME) Conferences",
      "Hospital Branch Launches & Community Health Drives",
      "Staff Engagement & Annual Recognition Nights",
    ],
    complianceFocus: "Precision scheduling, clean AV staging, and seamless speaker/guest travel.",
  },
  {
    slug: "energy",
    name: "Energy, Oil & Petrochemicals",
    summary:
      "Enterprise summits, technical conferences, dealer meets, and corporate auxiliary procurement across India.",
    typicalPrograms: [
      "Annual Business & Safety Conferences",
      "Channel Partner & Dealer Meets",
      "Corporate Travel & Business Auxiliary Support",
    ],
    complianceFocus: "Zero-compromise safety standards and full financial auditability.",
  },
];
