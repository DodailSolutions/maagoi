import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { ServicePillar } from "@/data/services";
import { buildServiceSchema } from "@/lib/schema";

interface ServicePageTemplateProps {
  pillar: ServicePillar;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  highlights: { title: string; detail: string }[];
  defaultEventType: string;
}

export function ServicePageTemplate({
  pillar,
  eyebrow,
  heroTitle,
  heroSubtitle,
  highlights,
  defaultEventType,
}: ServicePageTemplateProps) {
  const schema = buildServiceSchema({
    name: pillar.title,
    description: pillar.summary,
    url: pillar.href,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Dark Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={pillar.image}
            alt={pillar.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/70" />
        </div>

        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { name: "Services", url: "/services" },
              { name: pillar.shortTitle, url: pillar.href },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            {heroTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            {heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquiry" variant="primary" size="lg" trackingLabel={`service_cta_${pillar.slug}`}>
              Request a Proposal
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              View Our Work
            </Button>
          </div>
        </Container>
      </section>

      {/* Deliverables & Execution Outcomes */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Scope of Delivery
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                What We Execute Under {pillar.shortTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                {pillar.summary}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {pillar.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-ivory-300 bg-ivory-50 p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-navy-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm bg-navy-900 p-8 text-ivory-50">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Corporate Standards
                </p>
                <h3 className="mt-2 text-xl font-semibold">
                  Procurement & Execution Assurance
                </h3>
                <ul className="mt-6 space-y-4">
                  {pillar.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 border-b border-ivory-50/10 pb-4 text-sm text-ivory-200/90 last:border-0 last:pb-0"
                    >
                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Specialized Highlights */}
      <section className="border-y border-ivory-300 bg-ivory-50 py-16 sm:py-24">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Program Architecture
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
            How Maagoi Structures Every Engagement
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="rounded-sm border border-ivory-300 bg-ivory-100 p-6"
              >
                <span className="text-xs font-semibold tracking-widest text-gold-600">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-navy-900">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {h.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Enquiry Section */}
      <section id="enquiry" className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Start a Conversation
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                Request a {pillar.shortTitle} Proposal
              </h2>
            </div>
            <EnquiryForm defaultEventType={defaultEventType} />
          </div>
        </Container>
      </section>
    </>
  );
}
