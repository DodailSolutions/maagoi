export type PortfolioCategory =
  | "All"
  | "Corporate Events"
  | "Conferences"
  | "Award Ceremonies"
  | "Product Launches"
  | "Dealer Meets"
  | "Team Outings"
  | "Destination Events";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  location: string;
  image: string;
  imageAlt: string;
  objective: string;
  execution: string[];
  scaleNote: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Corporate Events",
  "Conferences",
  "Award Ceremonies",
  "Product Launches",
  "Dealer Meets",
  "Team Outings",
  "Destination Events",
];

// Authentic photographs sourced directly from maagoi.com without inventing fake client names or fabricated metrics
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "enterprise-mice-conference",
    title: "Enterprise MICE Leadership & Annual Conclave",
    category: "Conferences",
    location: "Hyderabad, Telangana",
    image: "/images/mice-event.jpg",
    imageAlt: "Enterprise MICE leadership conference stage and delegate seating",
    objective:
      "Deliver an end-to-end multi-session corporate conference with plenary staging, breakout coordination, and full delegate hospitality.",
    execution: [
      "Plenary stage design, LED backdrop, and broadcast-grade audio-visuals",
      "Delegate registration, badge printing, and concierge helpdesk",
      "Speaker scheduling, hospitality, and post-event attendance reporting",
    ],
    scaleNote: "Full-service MICE production",
  },
  {
    id: "annual-gala-award-night",
    title: "Corporate Annual Day & Recognition Gala",
    category: "Award Ceremonies",
    location: "Hyderabad, Telangana",
    image: "/images/event-gala-1.jpg",
    imageAlt: "Corporate annual day gala lighting and awards stage",
    objective:
      "Celebrate organizational milestones and recognize top-performing teams in a cohesive, high-energy evening program.",
    execution: [
      "Custom theme architecture, lighting design, and trophy presentation showflow",
      "Professional emcee curation and live entertainment integration",
      "Banquet coordination, photography, and executive VIP protocol",
    ],
    scaleNote: "Turnkey gala & recognition production",
  },
  {
    id: "pan-india-dealer-summit",
    title: "National Dealer & Channel Partner Summit",
    category: "Dealer Meets",
    location: "Pan-India Delivery",
    image: "/images/event-conference-1.jpg",
    imageAlt: "Corporate dealer summit conference auditorium",
    objective:
      "Unite regional distributors and channel partners for annual roadmap alignment, product showcases, and incentive awards.",
    execution: [
      "Multi-city flight and rail coordination with airport arrival protocol",
      "Hotel room block management and branded welcome desks",
      "Product showcase zone and evening awards dinner",
    ],
    scaleNote: "Multi-city travel & event integration",
  },
  {
    id: "srinagar-destination-meet",
    title: "Executive Destination Meeting & Offsite",
    category: "Destination Events",
    location: "Srinagar, Kashmir",
    image: "/images/event-destination-1.jpg",
    imageAlt: "Corporate destination offsite and group gathering",
    objective:
      "Execute a multi-day leadership destination meeting combining business review sessions with curated regional hospitality.",
    execution: [
      "End-to-end air travel, hotel accommodation, and local fleet logistics",
      "Conference room AV setup and executive meeting hospitality",
      "Curated sightseeing itineraries and on-ground tour directors",
    ],
    scaleNote: "Verified client-commended Kashmir program",
  },
  {
    id: "brand-product-launch",
    title: "Enterprise Product Launch & Media Showcase",
    category: "Product Launches",
    location: "Hyderabad & Metro Cities",
    image: "/images/event-launch-1.jpg",
    imageAlt: "Corporate product launch stage and lighting setup",
    objective:
      "Create an authoritative live reveal environment for stakeholders, enterprise buyers, and industry press.",
    execution: [
      "Synchronized AV reveal cues, stage rigging, and architectural lighting",
      "Press and VIP guest management with branded photo zones",
      "Technical rehearsals and redundant power/audio backups",
    ],
    scaleNote: "High-precision reveal choreography",
  },
  {
    id: "exhibition-pavilion-build",
    title: "Trade Exhibition Stall & Brand Pavilion",
    category: "Corporate Events",
    location: "HITEX / Convention Venues",
    image: "/images/event-exhibition-1.jpg",
    imageAlt: "Custom exhibition stall fabrication and corporate branding",
    objective:
      "Design and fabricate a high-visibility exhibition pavilion optimized for B2B lead capture and product demonstrations.",
    execution: [
      "Custom stall fabrication, structural branding, and demo counters",
      "On-site hospitality staffing and lead-capture zone layout",
      "Pre-show build supervision and post-show dismantling",
    ],
    scaleNote: "End-to-end exhibition fabrication",
  },
  {
    id: "team-building-offsite",
    title: "Corporate Team Building & Engagement Day",
    category: "Team Outings",
    location: "Hyderabad, Telangana",
    image: "/images/event-team-1.jpg",
    imageAlt: "Corporate team building outdoor engagement activity",
    objective:
      "Strengthen cross-functional collaboration and employee morale through structured outdoor challenges and facilitated activities.",
    execution: [
      "Facilitated team challenges, safety marshals, and game zones",
      "Chartered coach transport, catering, and medical/first-aid readiness",
      "Custom branding, photography, and post-event highlight reel",
    ],
    scaleNote: "High-participation workforce engagement",
  },
  {
    id: "corporate-stage-symposium",
    title: "Large-Format Corporate Townhall & Awards",
    category: "Corporate Events",
    location: "Hyderabad, Telangana",
    image: "/images/event-stage-1.jpg",
    imageAlt: "Large corporate stage and audience gathering",
    objective:
      "Deliver seamless stage production, crowd flow, and hospitality for large enterprise employee gatherings.",
    execution: [
      "Wide-format projection, line-array audio, and stage lighting",
      "Structured guest seating, security coordination, and F&B service",
      "Real-time show-calling from concept to final wrap",
    ],
    scaleNote: "Up to 800+ pax single-venue execution",
  },
];
