import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  Globe2,
  GraduationCap,
  Lock,
  MapPin,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { AboutEventsCarousel } from "@/components/sections/AboutEventsCarousel";
import { COMPANY, VERIFIED_TESTIMONIALS } from "@/data/company";
import { INDUSTRIES } from "@/data/industries";
import { CORPORATE_FAQS } from "@/data/faq";
import { buildFaqSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Maagoi India | Corporate Event Management & MICE Company",
  description:
    "Every event has a purpose. We make it unforgettable. Integrated corporate event management, MICE, destination offsites, corporate training, and business auxiliary services from Hyderabad across India & Asia.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "corporate event management company",
    "corporate event organisers in India",
    "MICE event management company",
    "corporate event management Hyderabad",
  ],
});

const SERVICE_CARDS = [
  {
    title: "Corporate Events",
    href: "/services/corporate-events",
    icon: CalendarCheck2,
  },
  {
    title: "MICE & Exhibitions",
    href: "/services/mice-management",
    icon: Globe2,
  },
  {
    title: "Corporate Training",
    href: "/services/corporate-training",
    icon: GraduationCap,
  },
  {
    title: "Tours & Destination",
    href: "/services/destination-management",
    icon: Compass,
  },
  {
    title: "Business Auxiliary",
    href: "/services/business-auxiliary",
    icon: PackageCheck,
  },
  {
    title: "Hyderabad MICE",
    href: "/hyderabad",
    icon: Building2,
  },
];

const TRAINING_PROGRAMS = [
  {
    icon: TrendingUp,
    title: "Business Development",
    desc: "Lead generation, negotiation tactics, enterprise sales communication, and customer service excellence.",
  },
  {
    icon: MessageSquare,
    title: "Soft Skills",
    desc: "Interpersonal communication, conflict resolution, teamwork, time management, and stress resilience.",
  },
  {
    icon: Cpu,
    title: "Technology Training",
    desc: "Role-specific software, enterprise applications, and digital workflow upskilling.",
  },
  {
    icon: Lock,
    title: "Information Security",
    desc: "Cybersecurity awareness and practical protocols to protect teams from data breaches.",
  },
  {
    icon: Award,
    title: "Industry Certifications",
    desc: "Structured preparation for recognized credentials such as Lean Six Sigma and project management.",
  },
  {
    icon: Briefcase,
    title: "Executive Trainings",
    desc: "Leadership communication, strategic decision-making, and managerial effectiveness.",
  },
];

const WORK_HIGHLIGHTS = [
  {
    title: "Corporate Conferences",
    image: "/images/mice-event.jpg",
    alt: "Maagoi India corporate conference stage and delegate seating",
    href: "/portfolio",
  },
  {
    title: "Exhibitions & Trade Shows",
    image: "/images/event-exhibition-1.jpg",
    alt: "Custom trade exhibition stall and brand pavilion by Maagoi India",
    href: "/portfolio",
  },
  {
    title: "Team Engagement Events",
    image: "/images/event-team-1.jpg",
    alt: "Corporate team building and engagement activities",
    href: "/portfolio",
  },
  {
    title: "Annual Days & Celebrations",
    image: "/images/event-gala-1.jpg",
    alt: "Corporate annual day gala and cultural celebration",
    href: "/portfolio",
  },
];

export default function HomePage() {
  const faqSchema = buildFaqSchema(CORPORATE_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. BRIGHT SPLIT DIAGONAL HERO SECTION */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="relative z-10 flex flex-col justify-center px-4 pb-16 pt-12 sm:px-6 lg:col-span-6 lg:px-8 lg:pb-24 lg:pt-20">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-900">
              Corporate &amp; Business Events • Est. {COMPANY.establishedYear}
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem]">
              Every Event Has a Purpose. We Make It{" "}
              <span className="relative inline-block text-gold-500">
                Unforgettable.
                <span
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gold-500/30"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
              From corporate conferences and large-scale events to destination experiences
              and employee engagement, Maagoi delivers integrated event solutions from
              concept to flawless execution.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                trackingLabel="hero_request_proposal"
              >
                <span>Plan Your Event</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/services"
                variant="ghost"
                size="lg"
                trackingLabel="hero_explore_services"
              >
                <span>Our Services</span>
              </Button>
            </div>
          </div>

          {/* Right Diagonal Conference Carousel */}
          <HeroCarousel />
        </div>
      </section>

      {/* 2. FLOATING 4-COLUMN CREDIBILITY STATS BAR */}
      <section className="relative z-20 -mt-6 px-4 sm:px-6 lg:-mt-10 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-xl border border-ivory-300 bg-white p-5 shadow-lg sm:p-6">
          <div className="grid grid-cols-2 gap-6 divide-ivory-200 sm:grid-cols-4 sm:divide-x">
            <div className="flex items-center gap-3.5 sm:pl-2">
              <CalendarCheck2 className="h-9 w-9 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                  {COMPANY.eventsDelivered}
                </p>
                <p className="text-xs font-medium text-ink-600">Events Executed</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 sm:pl-6">
              <Users className="h-9 w-9 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                  Since {COMPANY.establishedYear}
                </p>
                <p className="text-xs font-medium text-ink-600">Corporate Track Record</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 sm:pl-6">
              <MapPin className="h-9 w-9 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                  India &amp; Asia
                </p>
                <p className="text-xs font-medium text-ink-600">Event Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 sm:pl-6">
              <Award className="h-9 w-9 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
                  800+ Pax
                </p>
                <p className="text-xs font-medium text-ink-600">Single-Venue Scale</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES — 6 CLEAN ELEVATED CARDS */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold-500/50" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Our Services
              </p>
              <span className="h-px w-8 bg-gold-500/50" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy-900 sm:text-4xl">
              End-to-End Event Solutions
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SERVICE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <MotionReveal key={card.title} delay={idx * 0.04}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col items-center justify-between rounded-xl border border-ivory-300 bg-white p-6 text-center shadow-xs transition-all hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-md"
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gold-500/10 text-gold-500 transition-colors group-hover:bg-gold-500 group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-heading text-sm font-bold leading-snug text-navy-900 sm:text-base">
                        {card.title}
                      </h3>
                    </div>
                    <span
                      className="mt-5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/15 text-gold-600 transition-colors group-hover:bg-gold-500 group-hover:text-white"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </MotionReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. ABOUT MAAGOI INDIA — ANGLED PHOTO + CAPABILITIES */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <AboutEventsCarousel />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                About Maagoi India
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy-900 sm:text-4xl">
                A Trusted Partner for Corporate Events
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                {COMPANY.legalName} is a Hyderabad-based event, MICE, destination, and
                corporate services company established in {COMPANY.establishedYear},
                delivering end-to-end solutions for enterprises, institutions, and brands
                across India and selected Asian destinations.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: FileCheck2, label: "Strategic Planning" },
                  { icon: Sparkles, label: "Creative Execution" },
                  { icon: ShieldCheck, label: "Audit Ready" },
                  { icon: Globe2, label: "Pan-India Delivery" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2">
                      <Icon className="h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                      <span className="text-xs font-semibold text-navy-900">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Button href="/about" variant="ghost" size="md">
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. EVENT HIGHLIGHTS — OUR WORK IN ACTION (4 PHOTO CARDS) */}
      <section className="border-t border-ivory-200 bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Event Highlights
              </p>
              <h2 className="mt-1.5 font-heading text-3xl font-bold text-navy-900 sm:text-4xl">
                Our Work in Action
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:text-navy-900"
            >
              <span>View All Events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_HIGHLIGHTS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-xl border border-ivory-300 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <h3 className="font-heading text-sm font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-white transition-colors group-hover:bg-navy-900"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. DEDICATED CORPORATE TRAINING HIGHLIGHT SECTION */}
      <section className="bg-navy-950 py-16 text-white sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                Corporate Training Services
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
                Level Up Your Workforce With Custom Learning Plans
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ivory-200/85">
                From new-hire onboarding and compliance to executive leadership, Maagoi India
                delivers instructor-led workshops, virtual sessions, and residential offsite
                training tailored to your organization&apos;s goals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/services/corporate-training" variant="primary" size="md">
                <span>Explore Corporate Training</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Request Training Plan
              </Button>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRAINING_PROGRAMS.map((prog) => {
              const Icon = prog.icon;
              return (
                <Link
                  key={prog.title}
                  href="/services/corporate-training"
                  className="group rounded-xl border border-white/12 bg-navy-900/75 p-6 transition-all hover:border-gold-400/60 hover:bg-navy-900"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-200/80">
                    {prog.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. INDUSTRIES SERVED */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Sector Expertise"
              title="Trusted Across Regulated & High-Growth Industries"
              description="Serving IT, Pharmaceuticals, FMCG, Manufacturing, Banking, Government, Education, Healthcare, and Energy organizations."
            />
            <Button href="/industries" variant="ghost" size="md">
              <span>Explore All 9 Sectors</span>
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.slice(0, 6).map((ind) => (
              <div
                key={ind.slug}
                className="rounded-xl border border-ivory-300 bg-ivory-100 p-6 transition-colors hover:border-gold-500/40"
              >
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {ind.summary}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. VERIFIED CLIENT FEEDBACK */}
      <section className="border-y border-ivory-200 bg-ivory-100 py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Client Feedback"
            title="Verified Reviews From Enterprise & Destination Clients"
            description="Authentic client feedback preserved from Maagoi India engagements across Hyderabad, Srinagar, and pan-India programs."
          />

          <div className="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
            {VERIFIED_TESTIMONIALS.slice(0, 3).map((t) => (
              <blockquote
                key={t.context}
                className="flex w-[85vw] shrink-0 flex-col justify-between rounded-xl border border-ivory-300 bg-white p-7 shadow-xs md:w-auto"
              >
                <p className="text-sm leading-relaxed text-navy-900 sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-2 border-t border-ivory-200 pt-4 text-xs font-semibold uppercase tracking-wider text-gold-600">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.context}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. FAQ & DIRECT CORPORATE ENQUIRY */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Common Questions"
                title="Procurement & Planning FAQ"
              />
              <div className="mt-8">
                <FaqAccordion items={CORPORATE_FAQS} />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Corporate Events Desk
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                  Plan Your Next Corporate Event or MICE Program
                </h2>
                <p className="mt-2 text-sm text-ink-600">
                  Share your brief below or call our Hyderabad desk directly at{" "}
                  <a
                    href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                    className="font-semibold text-navy-900 underline"
                  >
                    {COMPANY.contact.primaryPhone}
                  </a>
                  .
                </p>
              </div>
              <EnquiryForm compact />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
