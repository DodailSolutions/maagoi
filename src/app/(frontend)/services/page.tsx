import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SERVICE_PILLARS } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Event, MICE & Business Services",
  description:
    "Explore Maagoi India's five integrated corporate pillars: Corporate Event Management, MICE, Destination Management, Corporate Training, and Business Auxiliary Services.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Services", url: "/services" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            End-to-End Capabilities
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Integrated Corporate Event, MICE & Business Support Solutions
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Consolidate event production, delegate logistics, destination travel, workforce
            training, and corporate consumables under one accountable partner.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="space-y-8">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.slug}
                className="grid overflow-hidden rounded-sm border border-ivory-300 bg-ivory-50 lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] bg-navy-900 lg:col-span-5 lg:aspect-auto">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-gold-600">
                      PILLAR {pillar.code}
                    </span>
                    <h2 className="mt-2 font-heading text-2xl font-semibold text-navy-900 sm:text-3xl">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-600">
                      {pillar.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {pillar.deliverables.slice(0, 5).map((d) => (
                        <span
                          key={d}
                          className="rounded-sm border border-ivory-300 bg-ivory-100 px-3 py-1 text-xs font-medium text-navy-900"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={pillar.href}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-navy-800"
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
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
