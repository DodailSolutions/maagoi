import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { getCmsIndustries } from "@/lib/payload";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries Served | IT, Pharma, FMCG, Finance & Government",
  description:
    "Maagoi India delivers compliant corporate events, MICE conferences, dealer meets, and business support across IT, Pharmaceuticals, FMCG, Manufacturing, Banking, Government, Education, Healthcare, and Energy.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await getCmsIndustries();
  return (
    <>
      <InnerPageHero
        breadcrumbs={[{ name: "Industries", url: "/industries" }]}
        eyebrow="Sector Specialization"
        title="Tailored Event & MICE Execution Across 9 Core Industries"
        description="Every industry carries distinct compliance, audience, and procurement expectations. Our teams adapt production, hospitality, and documentation to fit your sector."
        backgroundImage="/images/event-corporate-1.jpg"
        backgroundAlt="Maagoi India corporate events across regulated industries"
      />

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, idx) => (
              <MotionReveal key={ind.slug} delay={idx * 0.04} variant="up">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-lg">
                <div>
                  <h2 className="font-heading text-xl font-semibold text-navy-900">
                    {ind.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {ind.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-ivory-200 pt-4">
                    {ind.typicalPrograms.map((prog) => (
                      <li
                        key={prog}
                        className="flex items-start gap-2 text-xs font-medium text-navy-900"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        <span>{prog}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl bg-ivory-100 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Compliance &amp; Delivery</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-600">
                    {ind.complianceFocus}
                  </p>
                </div>
              </article>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal variant="up">
            <div className="mt-14 rounded-2xl bg-navy-900 p-8 text-ivory-50 shadow-lg sm:flex sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h2 className="font-heading text-2xl font-semibold">
                Need Sector-Specific Corporate References?
              </h2>
              <p className="mt-2 text-sm text-ivory-200/80">
                Request a tailored capability deck aligned with your industry&apos;s procurement
                and event standards.
              </p>
            </div>
            <div className="mt-6 sm:mt-0">
              <Button href="/contact" variant="primary" size="lg">
                Request Capability Deck
              </Button>
            </div>
          </div>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}
