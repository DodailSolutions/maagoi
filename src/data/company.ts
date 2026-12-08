export const COMPANY = {
  name: "Maagoi India",
  legalName: "Maagoi India Private Limited",
  tagline: "Integrated Corporate Event, MICE & Destination Management Partner",
  domain: "https://maagoi.com",
  establishedYear: 2012,
  eventsDelivered: "4,500+",
  founder: {
    name: "Arvind Kumar",
    title: "Founder & CEO",
    credentials:
      "PGDM Graduate and MBA in International Business (Annamalai University, Chennai). Hospitality and event management veteran since 2008.",
    recognition: "Nandi Puraskaralu – 2021 (Organized by Department of Culture, Government of Telangana)",
    bio: "Arvind Kumar founded Maagoi India in 2012 after identifying the service gap between enterprise corporate expectations and fragmented market supply. Under his leadership, Maagoi ('Maa Group of Industries') has grown from Hyderabad into a trusted pan-India and Asia-wide corporate event, MICE, destination, and business auxiliary partner.",
  },
  address: {
    line1: "#51 & 52, 4th Floor, United Arcade Commercial Complex",
    line2: "PV Express Way (Pillar No. 143), Attapur",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500048",
    country: "India",
    full: "#51 & 52, 4th Floor, United Arcade Commercial Complex, PV Express Way (Pillar No. 143), Attapur, Hyderabad - 500048, Telangana, India",
  },
  contact: {
    primaryPhone: "+91 89781 66993",
    primaryPhoneRaw: "+918978166993",
    secondaryPhone: "+91 92950 02371",
    secondaryPhoneRaw: "+919295002371",
    corporateDeskPhones: ["+91 77801 46459", "+91 77801 82875"],
    whatsappNumber: "918978166993",
    whatsappUrl:
      "https://wa.me/918978166993?text=Hello%20Maagoi%20India%2C%20we%20would%20like%20to%20discuss%20a%20corporate%20event%20requirement.",
    emails: {
      events: "events@maagoi.com",
      founder: "arvind@maagoi.com",
      desk: "eventmanager1@maagoi.com",
    },
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/maagoi-india/",
    instagram: "https://www.instagram.com/maagoiindiahyd/",
    facebook: "https://www.facebook.com/destinationeventsasia",
    youtube: "https://www.youtube.com/channel/UC8cvw0ZDPc69RXeCUGfhYbA",
    twitter: "https://twitter.com/Maagoievents",
  },
  coverage: [
    "Hyderabad (HQ)",
    "Telangana & Andhra Pradesh",
    "Bengaluru",
    "Mumbai",
    "Delhi NCR",
    "Chennai",
    "Pune",
    "Goa",
    "Srinagar & Kashmir",
    "Selected Asian Destinations",
  ],
} as const;

export interface VerifiedTestimonial {
  quote: string;
  context: string;
}

// Preserved verbatim from existing maagoi.com without inventing unverified names or logos
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [
  {
    quote:
      "We strongly recommend Maagoi India for Corporate and other sectors as the best option in destination event management company. They are indeed one stop solution for all your needs.",
    context: "Corporate Destination Event Client",
  },
  {
    quote:
      "Wonderful services provided, Mr. Arvind is experienced in handling large corporate events, he took care of every step to get the successful finish of our 800pax corporate event.",
    context: "800-Delegate Corporate Event",
  },
  {
    quote:
      "One can rely on Maagoi India for corporate destination meetings. We had our meeting in Srinagar. MAAGOI team arranged a wonderful event.",
    context: "Corporate Destination Meeting — Srinagar",
  },
  {
    quote:
      "Maagoi India has organised Kashmir trip recently. Logistics part was taken care well with good accommodation, sightseeing and transport.",
    context: "Corporate Group Tour — Kashmir",
  },
  {
    quote:
      "Events were well organized and all we have to do is just stick on time to enjoy the most.",
    context: "Enterprise Event Program",
  },
];
