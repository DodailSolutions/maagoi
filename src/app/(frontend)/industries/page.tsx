import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Industries", url: "/industries" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Sector Specialization
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Tailored Event & MICE Execution Across 9 Core Industries
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Every industry carries distinct compliance, audience, and procurement expectations.
            Our teams adapt production, hospitality, and documentation to fit your sector.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <article
                key={ind.slug}
                className="flex flex-col justify-between rounded-sm border border-ivory-300 bg-ivory-50 p-7"
              >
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

                <div className="mt-6 rounded-sm bg-ivory-200/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Compliance & Delivery</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-600">
                    {ind.complianceFocus}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-sm bg-navy-900 p-8 text-ivory-50 sm:flex sm:items-center sm:justify-between sm:p-10">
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
        </Container>
      </section>
    </>
  );
}
