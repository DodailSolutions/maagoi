import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Portfolio", url: "/portfolio" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Our Work • 4,500+ Events Since 2012
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Corporate Event & MICE Portfolio
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Filter our authentic production archive by event format—from enterprise conferences
            and exhibition pavilions to dealer summits and Kashmir destination meetings.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <PortfolioShowcase showFilters={true} projects={projects} />

          <div className="mt-16 rounded-sm border border-ivory-300 bg-ivory-50 p-8 text-center sm:p-12">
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
        </Container>
      </section>
    </>
  );
}
