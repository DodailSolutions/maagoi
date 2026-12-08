import type { Metadata } from "next";
import { Award, CheckCircle2, Globe2, ShieldCheck, Target, Users } from "lucide-react";
import { AboutEventsCarousel } from "@/components/sections/AboutEventsCarousel";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";
import { getCmsAboutPage } from "@/lib/payload";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Maagoi India | Corporate Event & MICE Partner Since 2012",
  description:
    "Founded in 2012 by Arvind Kumar in Hyderabad, Maagoi India Pvt. Ltd. has delivered 4,500+ corporate events, MICE conferences, destination offsites, and training programs.",
  path: "/about",
  image: "/images/event-conference-2.jpg",
});

export default async function AboutPage() {
  const cms = await getCmsAboutPage();

  return (
    <>
      <InnerPageHero
        breadcrumbs={[{ name: "About Maagoi", url: "/about" }]}
        eyebrow={cms.heroEyebrow}
        title={cms.heroTitle}
        description={cms.heroSubtitle}
        backgroundImage="/images/event-conference-2.jpg"
        backgroundAlt="Maagoi India corporate conference and leadership summit"
        aside={
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
            <div className="rounded-xl bg-navy-900/70 p-4">
              <p className="font-heading text-2xl font-bold text-gold-400">
                {COMPANY.eventsDelivered}
              </p>
              <p className="mt-1 text-xs text-ivory-200/80">Events Delivered</p>
            </div>
            <div className="rounded-xl bg-navy-900/70 p-4">
              <p className="font-heading text-2xl font-bold text-white">
                Since {COMPANY.establishedYear}
              </p>
              <p className="mt-1 text-xs text-ivory-200/80">Enterprise Track Record</p>
            </div>
            <div className="rounded-xl bg-navy-900/70 p-4">
              <p className="font-heading text-2xl font-bold text-white">800+ Pax</p>
              <p className="mt-1 text-xs text-ivory-200/80">Single-Venue Scale</p>
            </div>
            <div className="rounded-xl bg-navy-900/70 p-4">
              <p className="font-heading text-2xl font-bold text-gold-400">India &amp; Asia</p>
              <p className="mt-1 text-xs text-ivory-200/80">Pan-Regional Delivery</p>
            </div>
          </div>
        }
      />

      {/* Story + Vision / Mission */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <MotionReveal variant="right" className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Our Story
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                {COMPANY.eventsDelivered} Events Delivered Across India &amp; Asia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">{cms.story}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Our flat management structure allows rapid decision-making and flexible adaptation
                when corporate priorities shift—while maintaining the documentation and financial
                audit rigor required by Fortune 500 enterprises, PSUs, and regulated sectors.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/12 text-gold-600">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-navy-900">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{cms.vision}</p>
                </div>
                <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/12 text-gold-600">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-navy-900">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{cms.mission}</p>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal variant="left" delay={0.1} className="lg:col-span-6">
              <AboutEventsCarousel />
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="border-y border-ivory-300 bg-white py-16 sm:py-24">
        <Container>
          <MotionReveal variant="up">
            <div className="overflow-hidden rounded-2xl bg-navy-900 p-8 text-ivory-50 shadow-xl sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                    Leadership
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                    {cms.founder.name} — {cms.founder.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                    {cms.founder.bio}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-200/75">
                    {cms.founder.credentials}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <div className="rounded-2xl border border-gold-500/35 bg-navy-950/75 p-6 backdrop-blur-xs">
                    <Award className="h-7 w-7 text-gold-400" aria-hidden="true" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-gold-400">
                      State Recognition
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-ivory-50">
                      {cms.founder.recognition}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      {/* Values & Geographic Coverage */}
      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MotionReveal variant="up">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Operating Principles
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
                  Our Core Values &amp; Operational Capabilities
                </h2>
              </MotionReveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {cms.coreValues.map((v, idx) => (
                  <MotionReveal key={v.title} delay={idx * 0.06} variant="up">
                    <div className="h-full rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-md">
                      <ShieldCheck className="h-5 w-5 text-gold-600" aria-hidden="true" />
                      <h3 className="mt-3 font-heading text-base font-bold text-navy-900">
                        {v.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{v.desc}</p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>

            <MotionReveal variant="left" delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-ivory-300 bg-white p-7 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/12 text-gold-600">
                  <Globe2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-navy-900">
                  Geographic Coverage
                </h2>
                <p className="mt-2 text-sm text-ink-600">
                  Direct headquarters in Hyderabad with pan-India and Asian delivery alliances:
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
            </MotionReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
