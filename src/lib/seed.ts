import type { Payload } from "payload";
import { COMPANY, VERIFIED_TESTIMONIALS } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { INDUSTRIES } from "@/data/industries";
import { CORPORATE_FAQS } from "@/data/faq";
import { getAllInsights } from "@/lib/mdx";
import {
  DEFAULT_HERO_CAROUSEL_SETTINGS,
  DEFAULT_HERO_SLIDES,
  DEFAULT_TRUST_MARQUEE_ITEMS,
  DEFAULT_WORK_CAROUSEL_SETTINGS,
  DEFAULT_WORK_HIGHLIGHTS,
} from "@/data/homepage";

export async function seedPayloadData(payload: Payload) {
  const summary: Record<string, number | string> = {};

  // 1. Seed default admin user if none exist
  const existingUsers = await payload.find({ collection: "users", limit: 1 });
  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: "users",
      data: {
        name: "Maagoi Admin",
        email: process.env.SEED_ADMIN_EMAIL || "admin@maagoi.com",
        password: process.env.SEED_ADMIN_PASSWORD || "MaagoiAdmin123!",
        role: "admin",
      },
    });
    summary.adminUser = "created";
  } else {
    summary.adminUser = "exists";
  }

  // 2. Seed Services
  let servicesCreated = 0;
  for (const s of SERVICE_PILLARS) {
    const found = await payload.find({
      collection: "services",
      where: { slug: { equals: s.slug } },
      limit: 1,
    });
    if (found.totalDocs === 0) {
      await payload.create({
        collection: "services",
        data: {
          code: s.code,
          slug: s.slug,
          title: s.title,
          shortTitle: s.shortTitle,
          tagline: s.tagline,
          summary: s.summary,
          imagePath: s.image,
          imageAlt: s.imageAlt,
          deliverables: s.deliverables.map((item) => ({ item })),
          outcomes: s.outcomes.map((item) => ({ item })),
        },
      });
      servicesCreated++;
    }
  }
  summary.servicesCreated = servicesCreated;

  // 3. Seed Portfolio
  let portfolioCreated = 0;
  for (const p of PORTFOLIO_PROJECTS) {
    const found = await payload.find({
      collection: "portfolio",
      where: { slug: { equals: p.id } },
      limit: 1,
    });
    if (found.totalDocs === 0) {
      await payload.create({
        collection: "portfolio",
        data: {
          slug: p.id,
          title: p.title,
          category: p.category,
          location: p.location,
          scaleNote: p.scaleNote,
          imagePath: p.image,
          imageAlt: p.imageAlt,
          objective: p.objective,
          execution: p.execution.map((item) => ({ item })),
        },
      });
      portfolioCreated++;
    }
  }
  summary.portfolioCreated = portfolioCreated;

  // 4. Seed Industries
  let industriesCreated = 0;
  for (const ind of INDUSTRIES) {
    const found = await payload.find({
      collection: "industries",
      where: { slug: { equals: ind.slug } },
      limit: 1,
    });
    if (found.totalDocs === 0) {
      await payload.create({
        collection: "industries",
        data: {
          slug: ind.slug,
          name: ind.name,
          summary: ind.summary,
          typicalPrograms: ind.typicalPrograms.map((program) => ({ program })),
          complianceFocus: ind.complianceFocus,
        },
      });
      industriesCreated++;
    }
  }
  summary.industriesCreated = industriesCreated;

  // 5. Seed Insights from MDX
  let insightsCreated = 0;
  for (const article of getAllInsights()) {
    const found = await payload.find({
      collection: "insights",
      where: { slug: { equals: article.slug } },
      limit: 1,
    });
    if (found.totalDocs === 0) {
      await payload.create({
        collection: "insights",
        data: {
          title: article.frontmatter.title,
          slug: article.slug,
          category: article.frontmatter.category,
          publishedAt: article.frontmatter.publishedAt,
          readTime: article.frontmatter.readTime,
          coverImagePath: article.frontmatter.coverImage,
          description: article.frontmatter.description,
          targetKeyword: article.frontmatter.targetKeyword,
          seoTitle: article.frontmatter.seoTitle,
          relatedServiceHref: article.frontmatter.relatedServiceHref,
          relatedServiceLabel: article.frontmatter.relatedServiceLabel,
          markdownContent: article.content,
        },
      });
      insightsCreated++;
    }
  }
  summary.insightsCreated = insightsCreated;

  // 6. Seed Globals
  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      name: COMPANY.name,
      legalName: COMPANY.legalName,
      tagline: COMPANY.tagline,
      establishedYear: COMPANY.establishedYear,
      eventsDelivered: COMPANY.eventsDelivered,
      primaryPhone: COMPANY.contact.primaryPhone,
      secondaryPhone: COMPANY.contact.secondaryPhone,
      whatsappUrl: COMPANY.contact.whatsappUrl,
      eventsEmail: COMPANY.contact.emails.events,
      founderEmail: COMPANY.contact.emails.founder,
      addressFull: COMPANY.address.full,
      socials: {
        linkedin: COMPANY.socials.linkedin,
        instagram: COMPANY.socials.instagram,
        facebook: COMPANY.socials.facebook,
        youtube: COMPANY.socials.youtube,
        twitter: COMPANY.socials.twitter,
      },
    },
  });

  await payload.updateGlobal({
    slug: "homepage",
    data: {
      heroSlides: DEFAULT_HERO_SLIDES.map((s) => ({
        imagePath: s.src,
        caption: s.caption,
        alt: s.alt,
      })),
      heroCarouselSettings: DEFAULT_HERO_CAROUSEL_SETTINGS,
      showTrustMarquee: true,
      trustMarqueeItems: DEFAULT_TRUST_MARQUEE_ITEMS.map((item) => ({
        name: item.name,
        subtitle: item.subtitle || "",
      })),
      workCarouselSettings: {
        ...DEFAULT_WORK_CAROUSEL_SETTINGS,
        slidesPerViewDesktop: String(DEFAULT_WORK_CAROUSEL_SETTINGS.slidesPerViewDesktop),
      },
      workHighlights: DEFAULT_WORK_HIGHLIGHTS.map((w) => ({
        title: w.title,
        category: w.category || "",
        imagePath: w.image,
        alt: w.alt,
        href: w.href,
      })),
      testimonials: VERIFIED_TESTIMONIALS.map((t) => ({
        quote: t.quote,
        context: t.context,
      })),
      faqs: CORPORATE_FAQS.map((f) => ({
        question: f.question,
        answer: f.answer,
      })),
    },
  });

  await payload.updateGlobal({
    slug: "about-page",
    data: {
      founder: {
        name: COMPANY.founder.name,
        title: COMPANY.founder.title,
        credentials: COMPANY.founder.credentials,
        recognition: COMPANY.founder.recognition,
        bio: COMPANY.founder.bio,
      },
    },
  });

  return summary;
}
