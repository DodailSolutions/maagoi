"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, Phone, MessageCircle, Sparkles } from "lucide-react";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

export function MobileBottomBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isServices = pathname.startsWith("/services");
  const isContact = pathname === "/contact";

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl border border-ivory-300/80 bg-white/88 px-2 py-1.5 shadow-[0_10px_30px_rgba(6,21,56,0.14)] backdrop-blur-xl">
        <Link
          href="/"
          className={`flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 transition-all duration-200 active:scale-95 ${
            isHome
              ? "bg-navy-900/8 text-navy-900"
              : "text-ink-600 hover:text-navy-900"
          }`}
        >
          <Home
            className={`h-[18px] w-[18px] ${isHome ? "text-gold-600" : ""}`}
            aria-hidden="true"
          />
          <span className="text-[10px] font-semibold tracking-tight">Home</span>
        </Link>

        <Link
          href="/services"
          className={`flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 transition-all duration-200 active:scale-95 ${
            isServices
              ? "bg-navy-900/8 text-navy-900"
              : "text-ink-600 hover:text-navy-900"
          }`}
        >
          <Briefcase
            className={`h-[18px] w-[18px] ${isServices ? "text-gold-600" : ""}`}
            aria-hidden="true"
          />
          <span className="text-[10px] font-semibold tracking-tight">Services</span>
        </Link>

        <a
          href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
          onClick={() => trackEvent("phone_click", { location: "mobile_bottom_bar" })}
          className="flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-ink-600 transition-all duration-200 hover:text-navy-900 active:scale-95"
        >
          <Phone className="h-[18px] w-[18px] text-navy-900" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-tight">Call</span>
        </a>

        <a
          href={COMPANY.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "mobile_bottom_bar" })}
          className="flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-ink-600 transition-all duration-200 hover:text-navy-900 active:scale-95"
        >
          <MessageCircle className="h-[18px] w-[18px] text-gold-600" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-tight">WhatsApp</span>
        </a>

        <Link
          href="/contact"
          onClick={() => trackEvent("cta_click", { label: "mobile_bottom_bar_proposal" })}
          className={`flex min-h-[46px] flex-[1.2] flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 py-1 text-white shadow-xs transition-all duration-200 active:scale-95 ${
            isContact
              ? "bg-gold-500"
              : "bg-navy-900 hover:bg-navy-800"
          }`}
        >
          <Sparkles className="h-[18px] w-[18px] text-gold-400" aria-hidden="true" />
          <span className="text-[10px] font-bold tracking-tight">Plan Event</span>
        </Link>
      </div>
    </nav>
  );
}
