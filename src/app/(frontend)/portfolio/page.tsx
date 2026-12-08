import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { Button } from "@/components/ui/Button";
import { buildPageMetadata } from "@/lib/seo";
import { getCmsPortfolio } from "@/lib/payload";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Our Work | Corporate Events & MICE Productions",
  description:
    "Browse authentic Maagoi India corporate event productions across conferences, award ceremonies, product launches, dealer meets, team outings, and destination events.",
  path: "/portfolio",
  image: "/images/event-gala-1.jpg",
});

export default async function PortfolioPage() {
  const projects = await getCmsPortfolio();
  return (
    <>
      <InnerPageHero
        breadcrumbs={[{ name: "Portfolio", url: "/portfolio" }]}
        eyebrow="Our Work • 4,500+ Events Since 2012"
        title="Corporate Event & MICE Portfolio"
        description="Filter our authentic production archive by event format—from enterprise conferences and exhibition pavilions to dealer summits and Kashmir destination meetings."
        backgroundImage="/images/event-gala-1.jpg"
        backgroundAlt="Maagoi India corporate gala and event portfolio"
      />

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <PortfolioShowcase showFilters={true} projects={projects} />

          <MotionReveal variant="up">
            <div className="mt-16 rounded-2xl border border-ivory-300 bg-white p-8 text-center shadow-sm sm:p-12">
            <h2 className="font-heading text-2xl font-semibold text-navy-900 sm:text-3xl">
              Planning an Upcoming Corporate Program?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ink-600 sm:text-base">
              Share your target dates, expected delegate count, and city—we will prepare a
              structured execution plan and budget estimate.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button href="/contact" variant="dark" size="lg">
                Request a Proposal
              </Button>
            </div>
          </div>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}
