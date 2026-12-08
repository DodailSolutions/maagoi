import { COMPANY } from "@/data/company";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: COMPANY.domain,
    logo: `${COMPANY.domain}/images/maagoi-logo.png`,
    foundingDate: String(COMPANY.establishedYear),
    founder: {
      "@type": "Person",
      name: COMPANY.founder.name,
      jobTitle: COMPANY.founder.title,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.contact.primaryPhoneRaw,
        contactType: "sales",
        email: COMPANY.contact.emails.events,
        areaServed: ["IN"],
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
    ],
    sameAs: Object.values(COMPANY.socials),
    knowsAbout: [
      "Corporate Event Management",
      "MICE Management",
      "Destination Management",
      "Corporate Training Services",
      "Business Auxiliary Services",
      "Hyderabad Corporate Events",
    ],
  };
}

export function buildLocalBusinessSchema(localSeo?: {
  primaryCity?: string;
  stateRegion?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  googleMapsUrl?: string;
  openingHours?: string;
  serviceAreas?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${COMPANY.domain}/#localbusiness`,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    image: `${COMPANY.domain}/images/mice-event.jpg`,
    url: COMPANY.domain,
    telephone: COMPANY.contact.primaryPhoneRaw,
    email: COMPANY.contact.emails.events,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
      addressLocality: localSeo?.primaryCity || COMPANY.address.city,
      addressRegion: localSeo?.stateRegion || COMPANY.address.state,
      postalCode: localSeo?.postalCode || COMPANY.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: localSeo?.latitude ?? 17.3676,
      longitude: localSeo?.longitude ?? 78.431,
    },
    ...(localSeo?.googleMapsUrl ? { hasMap: localSeo.googleMapsUrl } : {}),
    openingHours: localSeo?.openingHours || "Mo-Sa 09:30-19:00",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Corporate Event & MICE Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Event Management" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "MICE Management" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Destination Management & Corporate Travel" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Training Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Auxiliary Services" } },
      ],
    },
    areaServed: localSeo?.serviceAreas?.length
      ? localSeo.serviceAreas
      : [
          "Hyderabad",
          "HITEC City",
          "Gachibowli",
          "Genome Valley",
          "Telangana",
          "Andhra Pradesh",
          "India",
          "Asia",
        ],
    priceRange: "$$$",
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: COMPANY.name,
    url: COMPANY.domain,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "main p:first-of-type"],
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${COMPANY.domain}/insights?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: params.name,
    name: params.name,
    description: params.description,
    url: `${COMPANY.domain}${params.url}`,
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.domain,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${COMPANY.domain}${item.url}`,
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    image: params.image ? `${COMPANY.domain}${params.image}` : `${COMPANY.domain}/images/mice-event.jpg`,
    datePublished: params.datePublished,
    author: {
      "@type": "Organization",
      name: COMPANY.name,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url: `${COMPANY.domain}/images/maagoi-logo.png`,
      },
    },
    mainEntityOfPage: `${COMPANY.domain}/insights/${params.slug}`,
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
