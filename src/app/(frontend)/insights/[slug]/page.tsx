import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { getAllInsights, getInsightBySlug } from "@/lib/mdx";
import { buildArticleSchema } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllInsights().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return {
    title: article.frontmatter.seoTitle || article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: article.frontmatter.seoTitle || article.frontmatter.title,
      description: article.frontmatter.description,
      images: [article.frontmatter.coverImage || "/images/mice-event.jpg"],
    },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const schema = buildArticleSchema({
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    slug,
    datePublished: article.frontmatter.publishedAt,
    image: article.frontmatter.coverImage,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article>
        <header className="bg-navy-950 py-16 text-ivory-50 sm:py-20">
          <Container>
            <Breadcrumbs
              items={[
                { name: "Insights", url: "/insights" },
                { name: article.frontmatter.title, url: `/insights/${slug}` },
              ]}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {article.frontmatter.category}
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {article.frontmatter.title}
            </h1>
            <div className="mt-5 flex items-center gap-5 text-xs text-ivory-200/75">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                {article.frontmatter.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                {article.frontmatter.readTime}
              </span>
            </div>
          </Container>
        </header>

        <section className="bg-ivory-100 py-12 sm:py-16">
          <Container>
            <div className="mx-auto max-w-3xl">
              <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-sm border border-ivory-300 bg-navy-900">
                <Image
                  src={article.frontmatter.coverImage || "/images/mice-event.jpg"}
                  alt={article.frontmatter.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-6 text-base leading-relaxed text-ink-600 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy-900 [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-navy-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_strong]:text-navy-900">
                <MDXRemote source={article.content} />
              </div>

              <div className="mt-14 rounded-sm bg-navy-900 p-8 text-ivory-50">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Related Capability
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold">
                  Need Execution Support for {article.frontmatter.relatedServiceLabel}?
                </h2>
                <p className="mt-2 text-sm text-ivory-200/80">
                  Speak with Maagoi India&apos;s corporate events desk for venue sourcing,
                  production, and end-to-end logistics.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/contact" variant="primary" size="md">
                    Request a Proposal
                  </Button>
                  <Link
                    href={article.frontmatter.relatedServiceHref}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-ivory-50/25 px-5 py-2 text-sm font-medium text-ivory-50 hover:bg-ivory-50/10"
                  >
                    <span>Explore {article.frontmatter.relatedServiceLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
