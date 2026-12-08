"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ABOUT_EVENT_SLIDES = [
  {
    src: "/images/event-conference-2.jpg",
    alt: "Maagoi India corporate conference and delegate management",
    caption: "Enterprise Conferences & Summits",
  },
  {
    src: "/images/event-corporate-2.jpg",
    alt: "Maagoi India corporate destination meeting in Srinagar",
    caption: "Srinagar Corporate Destination Meet",
  },
  {
    src: "/images/event-gala-2.jpg",
    alt: "Maagoi India annual day gala and awards night",
    caption: "Annual Day Galas & Recognition Nights",
  },
  {
    src: "/images/event-destination-1.jpg",
    alt: "Maagoi India corporate offsite and group travel",
    caption: "Corporate Offsites & Incentive Travel",
  },
  {
    src: "/images/event-launch-1.jpg",
    alt: "Maagoi India product launch and stage production",
    caption: "Product Launches & Brand Reveals",
  },
  {
    src: "/images/event-awards-1.jpg",
    alt: "Maagoi India corporate award ceremony",
    caption: "Award Ceremonies & Executive Galas",
  },
];

export function AboutEventsCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % ABOUT_EVENT_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActive(
      (prev) => (prev - 1 + ABOUT_EVENT_SLIDES.length) % ABOUT_EVENT_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(nextSlide, 4500);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  return (
    <div
      className="relative mx-auto max-w-lg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Maagoi India real event photography"
    >
      <div
        className="absolute -bottom-3 -left-3 h-28 w-28 rounded-bl-2xl bg-gold-500"
        aria-hidden="true"
      />
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ivory-300 bg-navy-900 shadow-xl">
        {ABOUT_EVENT_SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isCurrent ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
            </div>
          );
        })}

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous event photo"
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/60 text-white backdrop-blur-xs transition-colors hover:bg-gold-500"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next event photo"
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/60 text-white backdrop-blur-xs transition-colors hover:bg-gold-500"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-between gap-3 px-4">
          <span className="rounded-full bg-navy-950/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            {ABOUT_EVENT_SLIDES[active].caption}
          </span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Select event photo">
            {ABOUT_EVENT_SLIDES.map((slide, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${slide.caption}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all ${
                    isCurrent ? "w-5 bg-gold-400" : "w-2 bg-white/65 hover:bg-white"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
