import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { getCmsServices } from "@/lib/payload";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Event, MICE & Business Services",
  description:
    "Explore Maagoi India's five integrated corporate pillars: Corporate Event Management, MICE, Destination Management, Corporate Training, and Business Auxiliary Services.",
  path: "/services",
});

export default async function ServicesOverviewPage() {
  const pillars = await getCmsServices();

  return (
    <>
      <InnerPageHero
        breadcrumbs={[{ name: "Services", url: "/services" }]}
        eyebrow="End-to-End Capabilities"
        title="Integrated Corporate Event, MICE & Business Support Solutions"
        description="Consolidate event production, delegate logistics, destination travel, workforce training, and corporate consumables under one accountable partner."
        backgroundImage="/images/mice-event.jpg"
        backgroundAlt="Maagoi India integrated corporate event and MICE solutions"
      />

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="space-y-10">
            {pillars.map((pillar, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <MotionReveal key={pillar.slug} delay={idx * 0.05} variant="up">
                  <div className="group grid overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-xs transition-all duration-300 hover:border-gold-500/40 hover:shadow-lg lg:grid-cols-12">
                    <div
                      className={`relative aspect-[16/10] overflow-hidden bg-navy-900 lg:col-span-5 lg:aspect-auto ${
                        reversed ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-gold-400 backdrop-blur-xs">
                        PILLAR {pillar.code}
                      </span>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                          PILLAR {pillar.code}
                        </span>
                        <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                          {pillar.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-ink-600">
                          {pillar.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {pillar.deliverables.slice(0, 5).map((d) => (
                            <span
                              key={d}
                              className="rounded-full border border-ivory-300 bg-ivory-100 px-3.5 py-1 text-xs font-medium text-navy-900"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          href={pillar.href}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-ivory-50 transition-colors hover:bg-navy-800"
                        >
                          <span>Explore {pillar.shortTitle}</span>
                          <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                        </Link>
                        <Button href="/contact" variant="ghost" size="md">
                          Request Proposal
                        </Button>
                      </div>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
