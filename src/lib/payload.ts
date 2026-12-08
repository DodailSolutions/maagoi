import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { COMPANY, VERIFIED_TESTIMONIALS } from "@/data/company";
import { SERVICE_PILLARS, type ServicePillar } from "@/data/services";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/portfolio";
import { INDUSTRIES, type IndustryVertical } from "@/data/industries";
import { CORPORATE_FAQS, type FaqItem } from "@/data/faq";
import { getAllInsights, type InsightArticle } from "@/lib/mdx";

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

export async function getCmsHomepageData() {
  const payload = await getPayloadClient();
  const fallback = {
    testimonials: VERIFIED_TESTIMONIALS,
    faqs: CORPORATE_FAQS,
    company: COMPANY,
  };
  if (!payload) return fallback;

  try {
    const homepage = await payload.findGlobal({ slug: "homepage" });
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
