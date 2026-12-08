"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, CheckCircle2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface PortfolioShowcaseProps {
  limit?: number;
  showFilters?: boolean;
  projects?: PortfolioProject[];
}

export function PortfolioShowcase({
  limit,
  showFilters = true,
  projects = PORTFOLIO_PROJECTS,
}: PortfolioShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter portfolio by event category"
          className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  trackEvent("portfolio_filter", { category: cat });
                }}
                className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  active
                    ? "bg-navy-900 text-gold-400 shadow-xs"
                    : "border border-ivory-300 bg-white text-ink-600 hover:border-navy-900/30 hover:text-navy-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile swipeable / desktop editorial grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => (
          <MotionReveal key={project.id} delay={idx * 0.05} variant="up">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-lg">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-sm bg-navy-950/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                {project.category}
              </span>
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-xs font-medium text-ivory-100">
                <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                {project.location}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                {project.scaleNote}
              </p>
              <h3 className="mt-1.5 font-heading text-lg font-semibold leading-snug text-navy-900">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {project.objective}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-ivory-200 pt-4 text-xs text-ink-600">
                {project.execution.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy-900 hover:text-gold-600"
                >
                  <span>Plan a similar program</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
