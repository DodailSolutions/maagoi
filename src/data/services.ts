export interface ServicePillar {
  slug: string;
  href: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  outcomes: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "corporate-events",
    href: "/services/corporate-events",
    code: "01",
    title: "Corporate Event Management",
    shortTitle: "Corporate Events",
    tagline: "High-impact annual days, award nights, product launches, and engagement programs.",
    summary:
      "End-to-end concept, stage architecture, AV production, celebrity and talent curation, and on-ground showflow management built for enterprise standards.",
    image: "/images/event-gala-1.jpg",
    imageAlt: "Maagoi India corporate gala and stage production",
    deliverables: [
      "Annual Day Celebrations & Jubilee Galas",
      "Corporate Award Nights & Recognition Ceremonies",
      "Product Launches & Brand Reveals",
      "Corporate Family Days & Milestone Celebrations",
      "Team Building Activities & Outdoor Challenges",
      "Employee Engagement & Cultural Office Activations",
      "Sales Conferences & Townhalls",
      "Executive Leadership Meetings",
      "Celebrity, Emcee & Entertainment Management",
    ],
    outcomes: [
      "Single-window production, AV, stage, and hospitality",
      "Audit-ready documentation and GST-compliant billing",
      "Dedicated show-caller and contingency protocols",
    ],
  },
  {
    slug: "mice-management",
    href: "/services/mice-management",
    code: "02",
    title: "MICE Management",
    shortTitle: "MICE Management",
    tagline: "Meetings, Incentives, Conferences, Exhibitions, and Dealer Meets at scale.",
    summary:
      "Structured delegate management, venue sourcing, exhibition stall fabrication, travel coordination, and on-site operations across Hyderabad, India, and Asia.",
    image: "/images/mice-event.jpg",
    imageAlt: "Maagoi India MICE conference and delegate management",
    deliverables: [
      "Large-Scale Corporate Conferences & Conventions",
      "Dealer Meets & Channel Partner Summits",
      "Incentive Travel Programs (Domestic & Asian)",
      "Exhibition Management & Custom Stall Fabrication",
      "Venue Sourcing, Negotiation & Contracting",
      "Delegate Registration & Badge Management",
      "Accommodation, Airport Transfers & Ground Fleet",
      "On-Site Hospitality & Speaker Coordination",
      "Post-Event Attendance & Financial Audit Reports",
    ],
    outcomes: [
      "Seamless 50 to 1,000+ delegate logistics",
      "Strong venue partnerships at HICC, HITEX & 5-star business hotels",
      "Transparent milestone-based procurement",
    ],
  },
  {
    slug: "destination-management",
    href: "/services/destination-management",
    code: "03",
    title: "Destination Management & Corporate Travel",
    shortTitle: "Destination Management",
    tagline: "Corporate offsites, incentive tours, and policy-compliant group travel.",
    summary:
      "Tailor-made domestic and international corporate travel, resort buyouts, itinerary engineering, visa liaison, and 24/7 traveler support.",
    image: "/images/event-destination-1.jpg",
    imageAlt: "Maagoi India corporate offsite and destination management",
    deliverables: [
      "Domestic Corporate Offsites (Goa, Srinagar, Coorg, Jaipur, Kerala)",
      "International Incentive Tours (Selected Asian Destinations)",
      "Group Flight & Hotel Contracting",
      "Visa Documentation & Liaison Support",
      "Ground Transportation & Airport Protocol",
      "Leadership Retreats & Resort Buyouts",
      "24/7 Corporate Traveler Support Desk",
    ],
    outcomes: [
      "Policy-compliant corporate travel bookings",
      "Consolidated hotel & airline negotiation leverage",
      "Zero-friction multi-city arrival and departure handling",
    ],
  },
  {
    slug: "corporate-training",
    href: "/services/corporate-training",
    code: "04",
    title: "Corporate Training Services",
    shortTitle: "Corporate Training",
    tagline: "Custom workforce capability programs integrated with offsite hospitality.",
    summary:
      "Structured learning interventions covering leadership, soft skills, business development, technology upskilling, and information security.",
    image: "/images/event-conference-1.jpg",
    imageAlt: "Maagoi India corporate training and executive seminar",
    deliverables: [
      "Executive & Leadership Development Programs",
      "Corporate Soft Skills & Communication Workshops",
      "Business Development & Enterprise Sales Training",
      "Corporate Technology Upskilling",
      "Information Security & Compliance Awareness",
      "Industry Certification Facilitation",
      "Training Needs Analysis & Custom Learning Plans",
    ],
    outcomes: [
      "Custom-scoped curricula aligned to business KPIs",
      "Seamless pairing with residential offsite logistics",
      "Vetted domain trainers and structured feedback",
    ],
  },
  {
    slug: "business-auxiliary",
    href: "/services/business-auxiliary",
    code: "05",
    title: "Business Auxiliary Services",
    shortTitle: "Business Auxiliary",
    tagline: "Single-window corporate procurement, consumables, and office support.",
    summary:
      "An agile intermediary fulfilling recurring corporate consumables, gifting, festival setups, and facility support—eliminating fragmented vendor onboarding.",
    image: "/images/event-corporate-1.jpg",
    imageAlt: "Maagoi India corporate support and business auxiliary services",
    deliverables: [
      "Corporate Gifting, Diwali Sweets & Milestone Hampers",
      "Office Stationery, Cookies & Housekeeping Consumables",
      "Electrical Goods & Facility Maintenance Support",
      "Office Festival & Occasion Decor (New Year, Ganesh Puja, Iftar)",
      "Corporate Wellness (Yoga Trainer on Call, Health Checkups)",
      "Birthday/Anniversary Cakes, Flowers & Bouquets",
      "Newspaper Advertisements & Vendor Coordination",
    ],
    outcomes: [
      "Bypasses slow multi-vendor onboarding for miscellaneous spends",
      "Single GST-compliant vendor code and transparent service fee",
      "Reliable fulfillment for Admin and Procurement teams",
    ],
  },
];
