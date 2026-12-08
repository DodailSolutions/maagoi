import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface InnerPageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

export function InnerPageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  backgroundImage = "/images/mice-event.jpg",
  backgroundAlt = "Maagoi India corporate event production",
  actions,
  aside,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-14 text-ivory-50 sm:py-20 lg:py-24">
      {/* Subtle atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/75" />
      </div>
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-12" : ""}>
          <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
            <Breadcrumbs items={breadcrumbs} />
            <MotionReveal immediate variant="up" delay={0.04}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                {eyebrow}
              </p>
            </MotionReveal>
            <MotionReveal immediate variant="up" delay={0.1}>
              <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                {title}
              </h1>
            </MotionReveal>
            <MotionReveal immediate variant="up" delay={0.16}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
                {description}
              </p>
            </MotionReveal>
            {actions && (
              <MotionReveal immediate variant="up" delay={0.22}>
                <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
              </MotionReveal>
            )}
          </div>

          {aside && (
            <MotionReveal immediate variant="scale" delay={0.16} className="lg:col-span-5">
              {aside}
            </MotionReveal>
          )}
        </div>
      </Container>
    </section>
  );
}
