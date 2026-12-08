import type { Metadata } from "next";
import { MapPin, CheckCircle2, Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { COMPANY } from "@/data/company";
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

const HYDERABAD_CORRIDORS = [
  {
    zone: "HITEC City & Madhapur",
    focus: "IT/ITES annual days, product launches, townhalls, and HICC/HITEX conventions.",
  },
  {
    zone: "Gachibowli & Financial District",
    focus: "GCC leadership summits, BFSI award galas, and 5-star business hotel conferences.",
  },
  {
    zone: "Genome Valley & Pharma Hubs",
    focus: "Life-sciences symposia, medical conferences, and audit-compliant sales meets.",
  },
  {
    zone: "Shamirpet & Outer Resort Belt",
    focus: "Corporate day outings, structured team building, and residential leadership retreats.",
  },
];

export default function HyderabadPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Hyderabad", url: "/hyderabad" }]} />
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Corporate Head Office • Telangana & Andhra Pradesh
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Corporate Event & MICE Organisers in Hyderabad
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Operating from our Attapur corporate office since 2012, Maagoi India provides
            rapid on-ground production, venue coordination, and delegate logistics across
            Hyderabad, Telangana, and Andhra Pradesh.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Local Infrastructure Mastery
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                Serving Hyderabad&apos;s Enterprise & Convention Corridors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Whether coordinating multi-track conferences near HICC and HITEX, executive
                dinners in Jubilee Hills and Banjara Hills, or corporate offsites around
                Shamirpet, our local production crew and vendor network ensure reliable timelines
                and competitive venue contracting.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {HYDERABAD_CORRIDORS.map((c) => (
                  <div
                    key={c.zone}
                    className="rounded-sm border border-ivory-300 bg-ivory-50 p-5"
                  >
                    <Building2 className="h-5 w-5 text-gold-600" aria-hidden="true" />
                    <h3 className="mt-3 font-heading text-base font-semibold text-navy-900">
                      {c.zone}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                      {c.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-7">
                <h2 className="font-heading text-xl font-semibold text-navy-900">
                  Hyderabad Corporate Services
                </h2>
                <ul className="mt-5 space-y-3">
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

                <div className="mt-7 border-t border-ivory-200 pt-5 text-xs text-ink-600">
                  <strong className="text-navy-900">Head Office:</strong> {COMPANY.address.full}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="hyd-enquiry" className="border-t border-ivory-300 bg-ivory-50 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Hyderabad Corporate Desk
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                Request a Proposal for Hyderabad & Telangana
              </h2>
            </div>
            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
