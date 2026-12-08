"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/images/mice-event.jpg",
    alt: "Maagoi India corporate conference and leadership summit production",
    caption: "Corporate Conferences & Leadership Summits",
  },
  {
    src: "/images/event-gala-1.jpg",
    alt: "Maagoi India corporate annual day gala and awards stage",
    caption: "Annual Day Galas & Recognition Nights",
  },
  {
    src: "/images/event-conference-1.jpg",
    alt: "Maagoi India enterprise dealer meet and delegate auditorium",
    caption: "Pan-India Dealer Meets & Conventions",
  },
  {
    src: "/images/event-exhibition-1.jpg",
    alt: "Maagoi India custom trade exhibition stall and brand pavilion",
    caption: "Custom Exhibitions & Brand Pavilions",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(nextSlide, 5000);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  return (
    <div
      className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-6 lg:min-h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured Maagoi India corporate events"
    >
      {/* Emerald Diagonal Accent Wedge */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 bg-gold-500 lg:block"
        style={{ clipPath: "polygon(52% 0, 74% 0, 22% 100%, 0% 100%)" }}
        aria-hidden="true"
      />

      {/* Clipped Carousel Frame */}
      <div className="relative h-full min-h-[300px] w-full overflow-hidden bg-navy-950 sm:min-h-[380px] lg:min-h-[520px] lg:[clip-path:polygon(11%_0,100%_0,100%_100%,0%_100%)]">
        {HERO_SLIDES.map((slide, idx) => {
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
                priority={idx === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
            </div>
          );
        })}

        {/* Subtle Prev / Next Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous event slide"
          className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur-xs transition-colors hover:bg-gold-500 lg:left-16"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next event slide"
          className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur-xs transition-colors hover:bg-gold-500"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Bottom Caption & Indicator Dots */}
        <div className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-2.5 px-4 lg:bottom-14 lg:pl-14">
          <p className="rounded-full bg-navy-950/65 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
            {HERO_SLIDES[active].caption}
          </p>
          <div className="flex items-center gap-2" role="tablist" aria-label="Select hero slide">
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActive(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    isCurrent
                      ? "w-6 bg-gold-400"
                      : "w-2.5 bg-white/65 hover:bg-white"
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
