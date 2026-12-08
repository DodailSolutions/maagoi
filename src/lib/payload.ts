import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { COMPANY, VERIFIED_TESTIMONIALS } from "@/data/company";
import { SERVICE_PILLARS, type ServicePillar } from "@/data/services";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/portfolio";
import { INDUSTRIES, type IndustryVertical } from "@/data/industries";
import { CORPORATE_FAQS, type FaqItem } from "@/data/faq";
import { getAllInsights, type InsightArticle } from "@/lib/mdx";
import {
  DEFAULT_HERO_CAROUSEL_SETTINGS,
  DEFAULT_HERO_SLIDES,
  DEFAULT_TRUST_MARQUEE_ITEMS,
  DEFAULT_WORK_CAROUSEL_SETTINGS,
  DEFAULT_WORK_HIGHLIGHTS,
  type CarouselSettings,
  type HeroSlide,
  type TrustMarqueeItem,
  type WorkCarouselSettings,
  type WorkHighlightSlide,
} from "@/data/homepage";

export async function getPayloadClient(): Promise<Payload | null> {
  try {
    return await getPayload({ config });
  } catch (err) {
    console.warn("[Payload] Database unavailable, using static fallback:", (err as Error).message);
    return null;
  }
}

export async function getCmsServices(): Promise<ServicePillar[]> {
  const payload = await getPayloadClient();
  if (!payload) return SERVICE_PILLARS;

  try {
    const res = await payload.find({
      collection: "services",
      limit: 50,
      sort: "code",
    });
    if (!res.docs.length) return SERVICE_PILLARS;

    return res.docs.map((doc) => ({
      slug: String(doc.slug),
      href: `/services/${doc.slug}`,
      code: String(doc.code),
      title: String(doc.title),
      shortTitle: String(doc.shortTitle),
      tagline: String(doc.tagline),
      summary: String(doc.summary),
      image:
        (typeof doc.image === "object" && doc.image && "url" in doc.image && doc.image.url
          ? String(doc.image.url)
          : String(doc.imagePath || "/images/event-gala-1.jpg")),
      imageAlt: String(doc.imageAlt),
      deliverables: Array.isArray(doc.deliverables)
        ? doc.deliverables.map((d: { item?: string }) => String(d.item || "")).filter(Boolean)
        : [],
      outcomes: Array.isArray(doc.outcomes)
        ? doc.outcomes.map((o: { item?: string }) => String(o.item || "")).filter(Boolean)
        : [],
    }));
  } catch {
    return SERVICE_PILLARS;
  }
}

export async function getCmsPortfolio(): Promise<PortfolioProject[]> {
  const payload = await getPayloadClient();
  if (!payload) return PORTFOLIO_PROJECTS;

  try {
    const res = await payload.find({
      collection: "portfolio",
      limit: 100,
    });
    if (!res.docs.length) return PORTFOLIO_PROJECTS;

    return res.docs.map((doc) => ({
      id: String(doc.slug || doc.id),
      title: String(doc.title),
      category: doc.category as PortfolioProject["category"],
      location: String(doc.location),
      image:
        (typeof doc.image === "object" && doc.image && "url" in doc.image && doc.image.url
          ? String(doc.image.url)
          : String(doc.imagePath || "/images/mice-event.jpg")),
      imageAlt: String(doc.imageAlt),
      objective: String(doc.objective),
      execution: Array.isArray(doc.execution)
        ? doc.execution.map((e: { item?: string }) => String(e.item || "")).filter(Boolean)
        : [],
      scaleNote: String(doc.scaleNote),
    }));
  } catch {
    return PORTFOLIO_PROJECTS;
  }
}

export async function getCmsIndustries(): Promise<IndustryVertical[]> {
  const payload = await getPayloadClient();
  if (!payload) return INDUSTRIES;

  try {
    const res = await payload.find({
      collection: "industries",
      limit: 50,
    });
    if (!res.docs.length) return INDUSTRIES;

    return res.docs.map((doc) => ({
      slug: String(doc.slug),
      name: String(doc.name),
      summary: String(doc.summary),
      typicalPrograms: Array.isArray(doc.typicalPrograms)
        ? doc.typicalPrograms.map((p: { program?: string }) => String(p.program || "")).filter(Boolean)
        : [],
      complianceFocus: String(doc.complianceFocus),
    }));
  } catch {
    return INDUSTRIES;
  }
}

export async function getCmsInsights(): Promise<InsightArticle[]> {
  const payload = await getPayloadClient();
  if (!payload) return getAllInsights();

  try {
    const res = await payload.find({
      collection: "insights",
      limit: 100,
      sort: "-publishedAt",
    });
    if (!res.docs.length) return getAllInsights();

    return res.docs.map((doc) => ({
      slug: String(doc.slug),
      frontmatter: {
        title: String(doc.title),
        seoTitle: String(doc.seoTitle || doc.title),
        description: String(doc.description),
        targetKeyword: String(doc.targetKeyword || ""),
        category: String(doc.category),
        publishedAt: String(doc.publishedAt),
        readTime: String(doc.readTime),
        relatedServiceHref: String(doc.relatedServiceHref || "/services"),
        relatedServiceLabel: String(doc.relatedServiceLabel || "Our Services"),
        coverImage:
          (typeof doc.coverImage === "object" && doc.coverImage && "url" in doc.coverImage && doc.coverImage.url
            ? String(doc.coverImage.url)
            : String(doc.coverImagePath || "/images/mice-event.jpg")),
      },
      content: String(doc.markdownContent || ""),
    }));
  } catch {
    return getAllInsights();
  }
}

export type {
  CarouselSettings,
  HeroSlide,
  TrustMarqueeItem,
  WorkCarouselSettings,
  WorkHighlightSlide,
};

export async function getCmsHomepageData() {
  const payload = await getPayloadClient();
  const fallback = {
    testimonials: VERIFIED_TESTIMONIALS,
    faqs: CORPORATE_FAQS,
    company: COMPANY,
    heroSlides: DEFAULT_HERO_SLIDES,
    heroCarouselSettings: DEFAULT_HERO_CAROUSEL_SETTINGS,
    workHighlights: DEFAULT_WORK_HIGHLIGHTS,
    workCarouselSettings: DEFAULT_WORK_CAROUSEL_SETTINGS,
    showTrustMarquee: true,
    trustMarqueeItems: DEFAULT_TRUST_MARQUEE_ITEMS,
  };
  if (!payload) return fallback;

  try {
    const homepage = await payload.findGlobal({ slug: "homepage" });
    const rawHeroSettings = homepage?.heroCarouselSettings as
      | Partial<CarouselSettings>
      | undefined;
    const rawWorkSettings = homepage?.workCarouselSettings as
      | (Partial<Omit<WorkCarouselSettings, "slidesPerViewDesktop">> & {
          slidesPerViewDesktop?: string | number;
        })
      | undefined;

    const parsedDesktopCount = Number(rawWorkSettings?.slidesPerViewDesktop);
    const slidesPerViewDesktop: 2 | 3 | 4 =
      parsedDesktopCount === 2 || parsedDesktopCount === 4 ? parsedDesktopCount : 3;

    return {
      testimonials:
        Array.isArray(homepage?.testimonials) && homepage.testimonials.length > 0
          ? homepage.testimonials.map((t: { quote?: string; context?: string }) => ({
              quote: String(t.quote || ""),
              context: String(t.context || ""),
            }))
          : VERIFIED_TESTIMONIALS,
      faqs:
        Array.isArray(homepage?.faqs) && homepage.faqs.length > 0
          ? (homepage.faqs as FaqItem[])
          : CORPORATE_FAQS,
      company: COMPANY,
      heroSlides:
        Array.isArray(homepage?.heroSlides) && homepage.heroSlides.length > 0
          ? homepage.heroSlides.map(
              (s: { imagePath?: string; caption?: string; alt?: string }) => ({
                src: String(s.imagePath || "/images/mice-event.jpg"),
                caption: String(s.caption || ""),
                alt: String(s.alt || "Maagoi India corporate event"),
              })
            )
          : DEFAULT_HERO_SLIDES,
      heroCarouselSettings: {
        autoplay: rawHeroSettings?.autoplay ?? DEFAULT_HERO_CAROUSEL_SETTINGS.autoplay,
        autoplayInterval: Math.max(
          1500,
          Number(rawHeroSettings?.autoplayInterval) || DEFAULT_HERO_CAROUSEL_SETTINGS.autoplayInterval
        ),
        pauseOnHover:
          rawHeroSettings?.pauseOnHover ?? DEFAULT_HERO_CAROUSEL_SETTINGS.pauseOnHover,
        showArrows: rawHeroSettings?.showArrows ?? DEFAULT_HERO_CAROUSEL_SETTINGS.showArrows,
        showDots: rawHeroSettings?.showDots ?? DEFAULT_HERO_CAROUSEL_SETTINGS.showDots,
        enableHeroVideo:
          rawHeroSettings?.enableHeroVideo ?? DEFAULT_HERO_CAROUSEL_SETTINGS.enableHeroVideo,
        heroVideoUrl: rawHeroSettings?.heroVideoUrl
          ? String(rawHeroSettings.heroVideoUrl)
          : DEFAULT_HERO_CAROUSEL_SETTINGS.heroVideoUrl,
      },
      showTrustMarquee:
        typeof homepage?.showTrustMarquee === "boolean" ? homepage.showTrustMarquee : true,
      trustMarqueeItems:
        Array.isArray(homepage?.trustMarqueeItems) && homepage.trustMarqueeItems.length > 0
          ? homepage.trustMarqueeItems.map(
              (item: {
                name?: string;
                subtitle?: string;
                logo?: { url?: string } | string | number | null;
              }) => ({
                name: String(item.name || ""),
                subtitle: item.subtitle ? String(item.subtitle) : undefined,
                logoUrl:
                  typeof item.logo === "object" && item.logo !== null && item.logo.url
                    ? String(item.logo.url)
                    : undefined,
              })
            )
          : DEFAULT_TRUST_MARQUEE_ITEMS,
      workHighlights:
        Array.isArray(homepage?.workHighlights) && homepage.workHighlights.length > 0
          ? homepage.workHighlights.map(
              (w: {
                title?: string;
                category?: string;
                image?: { url?: string } | string | number | null;
                imagePath?: string;
                alt?: string;
                href?: string;
              }) => ({
                title: String(w.title || ""),
                category: w.category ? String(w.category) : undefined,
                image:
                  typeof w.image === "object" && w.image !== null && w.image.url
                    ? String(w.image.url)
                    : String(w.imagePath || "/images/mice-event.jpg"),
                alt: String(w.alt || w.title || "Maagoi India event highlight"),
                href: String(w.href || "/portfolio"),
              })
            )
          : DEFAULT_WORK_HIGHLIGHTS,
      workCarouselSettings: {
        autoplay: rawWorkSettings?.autoplay ?? DEFAULT_WORK_CAROUSEL_SETTINGS.autoplay,
        autoplayInterval: Math.max(
          1500,
          Number(rawWorkSettings?.autoplayInterval) || DEFAULT_WORK_CAROUSEL_SETTINGS.autoplayInterval
        ),
        pauseOnHover:
          rawWorkSettings?.pauseOnHover ?? DEFAULT_WORK_CAROUSEL_SETTINGS.pauseOnHover,
        loop: rawWorkSettings?.loop ?? DEFAULT_WORK_CAROUSEL_SETTINGS.loop,
        showArrows: rawWorkSettings?.showArrows ?? DEFAULT_WORK_CAROUSEL_SETTINGS.showArrows,
        showDots: rawWorkSettings?.showDots ?? DEFAULT_WORK_CAROUSEL_SETTINGS.showDots,
        slidesPerViewDesktop,
      },
    };
  } catch {
    return fallback;
  }
}

export interface CmsSiteSettings {
  gaMeasurementId: string;
  gtmId: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  localSeo: {
    primaryCity: string;
    stateRegion: string;
    postalCode: string;
    latitude: number;
    longitude: number;
    googleMapsUrl: string;
    openingHours: string;
    serviceAreas: string[];
  };
}

export async function getCmsSiteSettings(): Promise<CmsSiteSettings> {
  const fallback: CmsSiteSettings = {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    googleSiteVerification: "",
    bingSiteVerification: "",
    localSeo: {
      primaryCity: COMPANY.address.city,
      stateRegion: COMPANY.address.state,
      postalCode: COMPANY.address.postalCode,
      latitude: 17.3676,
      longitude: 78.431,
      googleMapsUrl: "",
      openingHours: "Mo-Sa 09:30-19:00",
      serviceAreas: [...COMPANY.coverage],
    },
  };

  const payload = await getPayloadClient();
  if (!payload) return fallback;

  try {
    const doc = await payload.findGlobal({ slug: "site-settings" });
    const analytics = (doc?.analyticsAndSeo || {}) as {
      gaMeasurementId?: string;
      gtmId?: string;
      googleSiteVerification?: string;
      bingSiteVerification?: string;
    };
    const local = (doc?.localSeo || {}) as {
      primaryCity?: string;
      stateRegion?: string;
      postalCode?: string;
      latitude?: number;
      longitude?: number;
      googleMapsUrl?: string;
      openingHours?: string;
      serviceAreas?: string;
    };

    return {
      gaMeasurementId: analytics.gaMeasurementId || fallback.gaMeasurementId,
      gtmId: analytics.gtmId || fallback.gtmId,
      googleSiteVerification: analytics.googleSiteVerification || "",
      bingSiteVerification: analytics.bingSiteVerification || "",
      localSeo: {
        primaryCity: local.primaryCity || fallback.localSeo.primaryCity,
        stateRegion: local.stateRegion || fallback.localSeo.stateRegion,
        postalCode: local.postalCode || fallback.localSeo.postalCode,
        latitude: typeof local.latitude === "number" ? local.latitude : fallback.localSeo.latitude,
        longitude: typeof local.longitude === "number" ? local.longitude : fallback.localSeo.longitude,
        googleMapsUrl: local.googleMapsUrl || "",
        openingHours: local.openingHours || fallback.localSeo.openingHours,
        serviceAreas: local.serviceAreas
          ? local.serviceAreas.split(",").map((s) => s.trim()).filter(Boolean)
          : fallback.localSeo.serviceAreas,
      },
    };
  } catch {
    return fallback;
  }
}

export async function getCmsAboutPage() {
  const fallback = {
    heroEyebrow: `Established ${COMPANY.establishedYear} • Hyderabad, India`,
    heroTitle: "Integrated Corporate Event, Destination & Business Services Since 2012",
    heroSubtitle: `${COMPANY.legalName} ("Maa Group of Industries") was built to bridge the gap between enterprise corporate expectations and fragmented event vendor supply.`,
    story:
      "Headquartered in Hyderabad with strategic alliances across major Indian metropolitan cities and selected Asian destinations, Maagoi India brings together hospitality, corporate travel, MICE production, workforce training, and business auxiliary services under a single accountable team.",
    vision:
      "To be an innovative leader in structured corporate event and destination management, continuously elevating client satisfaction and sustainable execution.",
    mission:
      "To build long-term enterprise partnerships through responsive, transparent, and cost-effective event, travel, and business auxiliary delivery.",
    coreValues: [
      {
        title: "Ownership Mindset",
        desc: "We treat every client program as our own—taking end-to-end accountability from initial concept to final wrap.",
      },
      {
        title: "Statutory & Financial Transparency",
        desc: "Full compliance with statutory requirements, clear milestone invoicing, and audit-ready post-event documentation.",
      },
      {
        title: "Safety & Employee Welfare",
        desc: "Disciplined crowd, travel, and venue safety protocols for employees, delegates, and leadership teams.",
      },
      {
        title: "Budget & Deadline Precision",
        desc: "Cost-effective corporate execution engineered to meet strict enterprise budgets without compromising quality.",
      },
    ],
    founder: COMPANY.founder,
  };

  const payload = await getPayloadClient();
  if (!payload) return fallback;

  try {
    const doc = await payload.findGlobal({ slug: "about-page" });
    const founder = (doc?.founder || {}) as Partial<typeof COMPANY.founder>;
    return {
      heroEyebrow: doc?.heroEyebrow ? String(doc.heroEyebrow) : fallback.heroEyebrow,
      heroTitle: doc?.heroTitle ? String(doc.heroTitle) : fallback.heroTitle,
      heroSubtitle: doc?.heroSubtitle ? String(doc.heroSubtitle) : fallback.heroSubtitle,
      story: doc?.story ? String(doc.story) : fallback.story,
      vision: doc?.vision ? String(doc.vision) : fallback.vision,
      mission: doc?.mission ? String(doc.mission) : fallback.mission,
      coreValues:
        Array.isArray(doc?.coreValues) && doc.coreValues.length > 0
          ? doc.coreValues.map((v: { title?: string; desc?: string }) => ({
              title: String(v.title || ""),
              desc: String(v.desc || ""),
            }))
          : fallback.coreValues,
      founder: {
        name: founder.name ? String(founder.name) : fallback.founder.name,
        title: founder.title ? String(founder.title) : fallback.founder.title,
        credentials: founder.credentials
          ? String(founder.credentials)
          : fallback.founder.credentials,
        recognition: founder.recognition
          ? String(founder.recognition)
          : fallback.founder.recognition,
        bio: founder.bio ? String(founder.bio) : fallback.founder.bio,
      },
    };
  } catch {
    return fallback;
  }
}

export async function getCmsHyderabadPage() {
  const fallback = {
    heroEyebrow: "Corporate Head Office • Telangana & Andhra Pradesh",
    heroTitle: "Corporate Event & MICE Organisers in Hyderabad",
    heroSubtitle:
      "Operating from our Attapur corporate office since 2012, Maagoi India provides rapid on-ground production, venue coordination, and delegate logistics across Hyderabad, Telangana, and Andhra Pradesh.",
    corridors: [
      {
        name: "HITEC City & Madhapur",
        description:
          "IT/ITES annual days, product launches, townhalls, and HICC/HITEX conventions.",
      },
      {
        name: "Gachibowli & Financial District",
        description:
          "GCC leadership summits, BFSI award galas, and 5-star business hotel conferences.",
      },
      {
        name: "Genome Valley & Pharma Hubs",
        description:
          "Life-sciences symposia, medical conferences, and audit-compliant sales meets.",
      },
      {
        name: "Shamirpet & Outer Resort Belt",
        description:
          "Corporate day outings, structured team building, and residential leadership retreats.",
      },
    ],
    keyVenues: [
      { venueName: "HICC & Novotel", capacity: "Up to 5,000+ Delegates" },
      { venueName: "HITEX Exhibition Centre", capacity: "Trade Shows & Expo Halls" },
      { venueName: "Taj Krishna / Park Hyatt", capacity: "Executive Summits & Galas" },
      { venueName: "ITC Kohenur / Trident", capacity: "Boardrooms & Tech Offsites" },
      { venueName: "GMR Arena & Shamirpet Resorts", capacity: "Annual Days & Team Retreats" },
    ],
  };

  const payload = await getPayloadClient();
  if (!payload) return fallback;

  try {
    const doc = await payload.findGlobal({ slug: "hyderabad-page" });
    return {
      heroEyebrow: doc?.heroEyebrow ? String(doc.heroEyebrow) : fallback.heroEyebrow,
      heroTitle: doc?.heroTitle ? String(doc.heroTitle) : fallback.heroTitle,
      heroSubtitle: doc?.heroSubtitle ? String(doc.heroSubtitle) : fallback.heroSubtitle,
      corridors:
        Array.isArray(doc?.corridors) && doc.corridors.length > 0
          ? doc.corridors.map((c: { name?: string; description?: string }) => ({
              name: String(c.name || ""),
              description: String(c.description || ""),
            }))
          : fallback.corridors,
      keyVenues:
        Array.isArray(doc?.keyVenues) && doc.keyVenues.length > 0
          ? doc.keyVenues.map((v: { venueName?: string; capacity?: string }) => ({
              venueName: String(v.venueName || ""),
              capacity: v.capacity ? String(v.capacity) : "",
            }))
          : fallback.keyVenues,
    };
  } catch {
    return fallback;
  }
}
