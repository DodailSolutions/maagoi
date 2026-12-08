"use client";

import Link from "next/link";
import { Phone, MessageSquare, FileText } from "lucide-react";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ivory-300 bg-ivory-50/95 backdrop-blur-md pb-safe md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2 px-3 pt-2">
        <a
          href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
          onClick={() => trackEvent("phone_click", { location: "mobile_bottom_bar" })}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-navy-900/15 bg-ivory-100 px-2 text-xs font-semibold text-navy-900"
        >
          <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={COMPANY.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "mobile_bottom_bar" })}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-navy-900/15 bg-ivory-100 px-2 text-xs font-semibold text-navy-900"
        >
          <MessageSquare className="h-4 w-4 text-gold-600" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact"
          onClick={() => trackEvent("cta_click", { label: "mobile_bottom_bar_proposal" })}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm bg-navy-900 px-2 text-xs font-semibold text-ivory-50"
        >
          <FileText className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>Proposal</span>
        </Link>
      </div>
    </div>
  );
}
