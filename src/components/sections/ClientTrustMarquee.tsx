"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import type { TrustMarqueeItem } from "@/data/homepage";

interface ClientTrustMarqueeProps {
  items: TrustMarqueeItem[];
}

export function ClientTrustMarquee({ items }: ClientTrustMarqueeProps) {
  if (!items || items.length === 0) return null;

  const track = [...items, ...items];

  return (
    <section
      aria-label="Enterprise trust and sector credentials"
      className="border-b border-ivory-200/80 bg-white py-5 sm:py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-center gap-2 text-center">
          <span className="h-px w-6 bg-gold-500/40" aria-hidden="true" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink-400">
            Trusted Across Enterprises &amp; Regulated Sectors
          </p>
          <span className="h-px w-6 bg-gold-500/40" aria-hidden="true" />
        </div>

        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[maagoi-marquee_34s_linear_infinite] gap-4 group-hover:[animation-play-state:paused]">
            {track.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-ivory-300/90 bg-ivory-100/75 px-4 py-2 transition-colors hover:border-gold-500/40 hover:bg-white"
              >
                {item.logoUrl ? (
                  <div className="relative h-6 w-14 shrink-0">
                    <Image
                      src={item.logoUrl}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/12 text-gold-600">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
                <div className="flex items-baseline gap-2 whitespace-nowrap">
                  <span className="font-heading text-xs font-bold text-navy-900 sm:text-sm">
                    {item.name}
                  </span>
                  {item.subtitle && (
                    <span className="text-[11px] font-medium text-ink-400">
                      • {item.subtitle}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
