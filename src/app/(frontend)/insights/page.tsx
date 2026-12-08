import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getCmsInsights } from "@/lib/payload";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corporate Event & MICE Insights",
  description:
    "Practical planning guides, checklists, and corporate event frameworks from Maagoi India's Hyderabad and pan-India production teams.",
  path: "/insights",
});

export default async function InsightsIndexPage() {
  const articles = await getCmsInsights();

  return (
    <>
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Insights", url: "/insights" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Playbooks & Planning Guides
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Corporate Event & MICE Insights
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Field-tested frameworks for HR, Admin, Procurement, and Marketing leaders planning
            annual days, MICE conferences, dealer meets, and corporate offsites in India.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-sm border border-ivory-300 bg-ivory-50 transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={article.frontmatter.coverImage || "/images/mice-event.jpg"}
                    alt={article.frontmatter.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-navy-950/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                    {article.frontmatter.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs text-ink-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.frontmatter.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.frontmatter.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-semibold leading-snug text-navy-900 group-hover:text-gold-600">
                    {article.frontmatter.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                    {article.frontmatter.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-900">
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
