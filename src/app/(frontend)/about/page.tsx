import type { Metadata } from "next";
import { Award, CheckCircle2, Globe2, ShieldCheck, Target, Users } from "lucide-react";
import { AboutEventsCarousel } from "@/components/sections/AboutEventsCarousel";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Maagoi India | Corporate Event & MICE Partner Since 2012",
  description:
    "Founded in 2012 by Arvind Kumar in Hyderabad, Maagoi India Pvt. Ltd. has delivered 4,500+ corporate events, MICE conferences, destination offsites, and training programs.",
  path: "/about",
  image: "/images/event-conference-2.jpg",
});

const CORE_VALUES = [
  {
    title: "Ownership Mindset",
    desc: "We treat every client program as our own—taking end-to-end accountability from initial concept to final wrap.",
  },
  {
    title: "Statutory & Financial Transparency",
    desc: "Full compliance with statutory requirements, clear milestone invoicing, and audit-ready post-event documentation.",
  },
  {
    title: "Safety & Employee Welfare",
    desc: "Disciplined crowd, travel, and venue safety protocols for employees, delegates, and leadership teams.",
  },
  {
    title: "Budget & Deadline Precision",
    desc: "Cost-effective corporate execution engineered to meet strict enterprise budgets without compromising quality.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "About Maagoi", url: "/about" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Established {COMPANY.establishedYear} • Hyderabad, India
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Integrated Corporate Event, Destination & Business Services Since 2012
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            {COMPANY.legalName} (&ldquo;Maa Group of Industries&rdquo;) was built to bridge the gap
            between enterprise corporate expectations and fragmented event vendor supply.
          </p>
        </Container>
      </section>

      {/* Story + Vision / Mission */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Our Story
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                {COMPANY.eventsDelivered} Events Delivered Across India & Asia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Headquartered in Hyderabad with strategic alliances across major Indian metropolitan
                cities and selected Asian destinations, Maagoi India brings together hospitality,
                corporate travel, MICE production, workforce training, and business auxiliary
                services under a single accountable team.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Our flat management structure allows rapid decision-making and flexible adaptation
                when corporate priorities shift—while maintaining the documentation and financial
                audit rigor required by Fortune 500 enterprises, PSUs, and regulated sectors.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-5">
                  <Target className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  <h3 className="mt-3 font-heading text-base font-semibold text-navy-900">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    To be an innovative leader in structured corporate event and destination
                    management, continuously elevating client satisfaction and sustainable execution.
                  </p>
                </div>
                <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-5">
                  <Users className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  <h3 className="mt-3 font-heading text-base font-semibold text-navy-900">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    Empowering organizations and teams to achieve more through purposeful,
                    memorable, and seamlessly executed corporate experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AboutEventsCarousel />
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="border-y border-ivory-300 bg-ivory-50 py-16 sm:py-24">
        <Container>
          <div className="rounded-sm bg-navy-900 p-8 text-ivory-50 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Leadership
                </p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                  {COMPANY.founder.name} — {COMPANY.founder.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                  {COMPANY.founder.bio}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory-200/75">
                  {COMPANY.founder.credentials}
                </p>
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-sm border border-gold-500/35 bg-navy-950/70 p-6">
                  <Award className="h-6 w-6 text-gold-400" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gold-400">
                    Recognition
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-ivory-50">
                    {COMPANY.founder.recognition}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values & Geographic Coverage */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Operating Principles
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">
                Our Core Values & Operational Capabilities
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {CORE_VALUES.map((v) => (
                  <div
                    key={v.title}
                    className="rounded-sm border border-ivory-300 bg-ivory-50 p-5"
                  >
                    <ShieldCheck className="h-5 w-5 text-gold-600" aria-hidden="true" />
                    <h3 className="mt-3 font-heading text-base font-semibold text-navy-900">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-7">
                <Globe2 className="h-5 w-5 text-gold-600" aria-hidden="true" />
                <h2 className="mt-3 font-heading text-xl font-semibold text-navy-900">
                  Geographic Coverage
                </h2>
                <p className="mt-2 text-sm text-ink-600">
                  Direct headquarters in Hyderabad with pan-India and Asian delivery alliances:
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {COMPANY.coverage.map((loc) => (
                    <li
                      key={loc}
                      className="flex items-center gap-2 text-sm font-medium text-navy-900"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{loc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href="/contact" variant="dark" size="md" className="w-full">
                    Discuss Your Next Event
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
