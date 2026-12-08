import type { Metadata } from "next";
import { MapPin, CheckCircle2, Building2 } from "lucide-react";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { COMPANY } from "@/data/company";
import { getCmsHyderabadPage } from "@/lib/payload";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Event & MICE Management Company in Hyderabad",
  description:
    "Headquartered in Attapur, Hyderabad, Maagoi India delivers corporate events, MICE conferences, team outings, and exhibition stalls across HITEC City, Gachibowli, HICC, HITEX, and Telangana.",
  path: "/hyderabad",
  keywords: [
    "event management company in Hyderabad",
    "corporate event organisers in Hyderabad",
    "MICE company Hyderabad",
    "conference organisers Hyderabad",
    "team building activities Hyderabad",
  ],
});

export default async function HyderabadPage() {
  const cms = await getCmsHyderabadPage();

  return (
    <>
      <InnerPageHero
        breadcrumbs={[{ name: "Hyderabad", url: "/hyderabad" }]}
        eyebrow={cms.heroEyebrow}
        title={cms.heroTitle}
        description={cms.heroSubtitle}
        backgroundImage="/images/maagoi-hq.jpg"
        backgroundAlt="Maagoi India Hyderabad corporate headquarters and MICE operations"
        actions={
          <>
            <Button href="#hyd-enquiry" variant="primary" size="lg">
              Plan a Hyderabad Event
            </Button>
            <Button
              href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
              variant="outline"
              size="lg"
              external
            >
              Call {COMPANY.contact.primaryPhone}
            </Button>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Key Venue Network
            </p>
            <ul className="mt-3 space-y-2.5">
              {cms.keyVenues.map((v) => (
                <li
                  key={v.venueName}
                  className="flex items-center justify-between gap-3 rounded-xl bg-navy-900/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-white">{v.venueName}</span>
                  {v.capacity && <span className="text-gold-400">{v.capacity}</span>}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MotionReveal variant="up">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Local Infrastructure Mastery
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                  Serving Hyderabad&apos;s Enterprise &amp; Convention Corridors
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  Whether coordinating multi-track conferences near HICC and HITEX, executive
                  dinners in Jubilee Hills and Banjara Hills, or corporate offsites around
                  Shamirpet, our local production crew and vendor network ensure reliable timelines
                  and competitive venue contracting.
                </p>
              </MotionReveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {cms.corridors.map((c, idx) => (
                  <MotionReveal key={c.name} delay={idx * 0.06} variant="up">
                    <div className="h-full rounded-2xl border border-ivory-300 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-md">
                      <Building2 className="h-5 w-5 text-gold-600" aria-hidden="true" />
                      <h3 className="mt-3 font-heading text-base font-bold text-navy-900">
                        {c.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                        {c.description}
                      </p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>

            <MotionReveal variant="left" delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl border border-ivory-300 bg-white p-7 shadow-sm sm:p-8">
                <h2 className="font-heading text-xl font-bold text-navy-900">
                  Hyderabad Corporate Services
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {[
                    "Corporate Annual Days, Award Nights & Jubilee Galas",
                    "HICC & HITEX Conference & Exhibition Stall Fabrication",
                    "HITEC City / Gachibowli Townhalls & Product Launches",
                    "Corporate Team Building & Resort Day Outings",
                    "RGIA Airport VIP Transfers & Hotel Room Block Management",
                    "Single-Vendor Business Auxiliary & Office Consumables",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-navy-900"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-start gap-2 border-t border-ivory-200 pt-5 text-xs text-ink-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  <span>
                    <strong className="text-navy-900">Head Office:</strong> {COMPANY.address.full}
                  </span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section id="hyd-enquiry" className="border-t border-ivory-300 bg-white py-16 sm:py-24">
        <Container>
          <MotionReveal variant="up">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Hyderabad Corporate Desk
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                  Request a Proposal for Hyderabad &amp; Telangana
                </h2>
              </div>
              <EnquiryForm />
            </div>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}
