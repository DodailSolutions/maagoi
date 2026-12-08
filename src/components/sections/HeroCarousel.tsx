"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  DEFAULT_HERO_CAROUSEL_SETTINGS,
  DEFAULT_HERO_SLIDES,
  type CarouselSettings,
  type HeroSlide,
} from "@/data/homepage";

interface HeroCarouselProps {
  slides?: HeroSlide[];
  settings?: CarouselSettings;
}

export function HeroCarousel({
  slides = DEFAULT_HERO_SLIDES,
  settings = DEFAULT_HERO_CAROUSEL_SETTINGS,
}: HeroCarouselProps) {
  const activeSlides = slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const showVideo = Boolean(settings.enableHeroVideo && settings.heroVideoUrl && !videoFailed);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  }, [activeSlides.length]);

  useEffect(() => {
    if (showVideo || !settings.autoplay || activeSlides.length <= 1) return;
    if (settings.pauseOnHover && paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(nextSlide, settings.autoplayInterval);
    return () => window.clearInterval(timer);
  }, [
    showVideo,
    settings.autoplay,
    settings.autoplayInterval,
    settings.pauseOnHover,
    paused,
    activeSlides.length,
    nextSlide,
  ]);

  const toggleVideoPlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      el.pause();
      setVideoPlaying(false);
    }
  };

  const currentIdx = active % activeSlides.length;

  return (
    <div
      className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-6 lg:min-h-[520px]"
      onMouseEnter={() => settings.pauseOnHover && setPaused(true)}
      onMouseLeave={() => settings.pauseOnHover && setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured Maagoi India corporate events"
    >
      {/* Emerald Diagonal Accent Wedge */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 bg-gold-500 lg:block"
        style={{ clipPath: "polygon(52% 0, 74% 0, 22% 100%, 0% 100%)" }}
        aria-hidden="true"
      />

      {/* Clipped Carousel / Video Frame */}
      <div className="relative h-full min-h-[300px] w-full overflow-hidden bg-navy-950 sm:min-h-[380px] lg:min-h-[520px] lg:[clip-path:polygon(11%_0,100%_0,100%_100%,0%_100%)]">
        {showVideo ? (
          <>
            <video
              ref={videoRef}
              src={settings.heroVideoUrl}
              poster={activeSlides[0]?.src}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/15 to-transparent" />
            <div className="absolute bottom-10 right-5 z-20 flex items-center gap-2.5 lg:bottom-14 lg:right-8">
              <span className="rounded-full bg-navy-950/65 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                Event Showreel
              </span>
              <button
                type="button"
                onClick={toggleVideoPlayback}
                aria-label={videoPlaying ? "Pause showreel video" : "Play showreel video"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/65 text-white backdrop-blur-md transition-colors hover:bg-gold-500"
              >
                {videoPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            {activeSlides.map((slide, idx) => {
              const isCurrent = idx === currentIdx;
              return (
                <div
                  key={`${slide.src}-${idx}`}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCurrent ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-transform duration-[6000ms] ease-out ${
                      isCurrent ? "scale-100" : "scale-105"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                </div>
              );
            })}

            {/* Subtle Prev / Next Controls */}
            {settings.showArrows && activeSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous event slide"
                  className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-gold-500 lg:left-16"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next event slide"
                  className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-gold-500"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Bottom Caption & Indicator Dots */}
            <div className="absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-2.5 px-4 lg:bottom-14 lg:pl-14">
              <p className="rounded-full bg-navy-950/65 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                {activeSlides[currentIdx]?.caption}
              </p>
              {settings.showDots && activeSlides.length > 1 && (
                <div className="flex items-center gap-2" role="tablist" aria-label="Select hero slide">
                  {activeSlides.map((slide, idx) => {
                    const isCurrent = idx === currentIdx;
                    return (
                      <button
                        key={`${slide.src}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                        onClick={() => setActive(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? "w-6 bg-gold-400"
                            : "w-2.5 bg-white/65 hover:bg-white"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
