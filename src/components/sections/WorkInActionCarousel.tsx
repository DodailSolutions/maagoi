"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { WorkCarouselSettings, WorkHighlightSlide } from "@/data/homepage";

interface WorkInActionCarouselProps {
  slides: WorkHighlightSlide[];
  settings: WorkCarouselSettings;
}

export function WorkInActionCarousel({ slides, settings }: WorkInActionCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState<number>(settings.slidesPerViewDesktop || 3);
  const touchStartX = useRef<number | null>(null);

  // Sync visible card count to viewport breakpoints for responsive sliding
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) {
        setPerView(1);
      } else if (window.innerWidth < 1024) {
        setPerView(2);
      } else {
        setPerView(settings.slidesPerViewDesktop || 3);
      }
    };
    updatePerView();
    window.addEventListener("resize", updatePerView, { passive: true });
    return () => window.removeEventListener("resize", updatePerView);
  }, [settings.slidesPerViewDesktop]);

  const safePerView = Math.max(1, Math.min(perView, slides.length || 1));
  const maxIndex = Math.max(0, slides.length - safePerView);
  const clampedIndex = Math.min(index, maxIndex);

  const nextSlide = useCallback(() => {
    if (maxIndex === 0) return;
    setIndex((prev) => {
      if (prev >= maxIndex) {
        return settings.loop ? 0 : maxIndex;
      }
      return prev + 1;
    });
  }, [maxIndex, settings.loop]);

  const prevSlide = useCallback(() => {
    if (maxIndex === 0) return;
    setIndex((prev) => {
      if (prev <= 0) {
        return settings.loop ? maxIndex : 0;
      }
      return prev - 1;
    });
  }, [maxIndex, settings.loop]);

  useEffect(() => {
    if (!settings.autoplay || maxIndex === 0) return;
    if (settings.pauseOnHover && paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(nextSlide, settings.autoplayInterval);
    return () => window.clearInterval(timer);
  }, [
    settings.autoplay,
    settings.autoplayInterval,
    settings.pauseOnHover,
    paused,
    maxIndex,
    nextSlide,
  ]);

  if (slides.length === 0) return null;

  const canGoPrev = settings.loop || clampedIndex > 0;
  const canGoNext = settings.loop || clampedIndex < maxIndex;
  const totalPages = maxIndex + 1;

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => settings.pauseOnHover && setPaused(true)}
      onMouseLeave={() => settings.pauseOnHover && setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) < 40) return;
        if (deltaX < 0) nextSlide();
        else prevSlide();
      }}
      aria-roledescription="carousel"
      aria-label="Our Work in Action event highlights"
    >
      {/* Viewport */}
      <div className="overflow-hidden py-1">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{
            transform: `translate3d(-${(clampedIndex * 100) / safePerView}%, 0, 0)`,
          }}
        >
          {slides.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="shrink-0 px-2.5 sm:px-3"
              style={{ width: `${100 / safePerView}%` }}
            >
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ivory-300/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                  {item.category && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                      {item.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 items-center justify-between gap-3 px-5 py-4">
                  <h3 className="font-heading text-base font-bold text-navy-900 transition-colors group-hover:text-gold-600">
                    {item.title}
                  </h3>
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-navy-900"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      {(settings.showArrows || settings.showDots) && totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4 px-2.5 sm:px-3">
          {settings.showDots ? (
            <div className="flex items-center gap-2" role="tablist" aria-label="Select work highlight slide">
              {Array.from({ length: totalPages }).map((_, pageIdx) => {
                const isCurrent = pageIdx === clampedIndex;
                return (
                  <button
                    key={pageIdx}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show slide ${pageIdx + 1}`}
                    onClick={() => setIndex(pageIdx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-7 bg-gold-500"
                        : "w-2.5 bg-navy-900/20 hover:bg-navy-900/45"
                    }`}
                  />
                );
              })}
            </div>
          ) : (
            <div />
          )}

          {settings.showArrows && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={!canGoPrev}
                aria-label="Previous work highlight"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-navy-900 shadow-xs transition-all hover:border-gold-500 hover:bg-gold-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={!canGoNext}
                aria-label="Next work highlight"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-navy-900 shadow-xs transition-all hover:border-gold-500 hover:bg-gold-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
