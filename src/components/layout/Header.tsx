"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Building2,
  Globe2,
  Compass,
  GraduationCap,
  PackageCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

const SERVICE_MENU = [
  {
    title: "Corporate Event Management",
    desc: "Annual days, award nights, product launches & employee engagement.",
    href: "/services/corporate-events",
    icon: Building2,
  },
  {
    title: "MICE Management",
    desc: "Conferences, exhibitions, dealer meets & incentive travel.",
    href: "/services/mice-management",
    icon: Globe2,
  },
  {
    title: "Destination Management",
    desc: "Domestic & Asian offsites, group travel & visa coordination.",
    href: "/services/destination-management",
    icon: Compass,
  },
  {
    title: "Corporate Training",
    desc: "Leadership, soft skills, technology & information security.",
    href: "/services/corporate-training",
    icon: GraduationCap,
  },
  {
    title: "Business Auxiliary Services",
    desc: "Single-vendor corporate procurement, gifting & consumables.",
    href: "/services/business-auxiliary",
    icon: PackageCheck,
  },
];

export function Header() {
  const pathname = usePathname();
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setMegaOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof open === "function" ? open(megaOpen) : open;
    setMegaOpenPath(next ? pathname : null);
  };

  const setMobileOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Navy Utility Bar (Desktop) */}
      <div className="hidden bg-navy-900 text-xs text-ivory-200 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
              onClick={() => trackEvent("phone_click", { location: "topbar" })}
              className="inline-flex items-center gap-1.5 hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>{COMPANY.contact.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${COMPANY.contact.emails.events}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-400"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>{COMPANY.contact.emails.events}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-ivory-200/80">
              <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>Hyderabad, India</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <a
              href={COMPANY.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400"
            >
              LinkedIn
            </a>
            <a
              href={COMPANY.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400"
            >
              Facebook
            </a>
            <a
              href={COMPANY.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400"
            >
              Instagram
            </a>
            <a
              href={COMPANY.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Main White Header */}
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 pt-safe ${
          scrolled ? "border-b border-ivory-300 shadow-sm" : "border-b border-ivory-200"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[84px] lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center pr-2 focus-visible:outline-2 focus-visible:outline-gold-500 xl:pr-4"
            aria-label="Maagoi India Home"
          >
            <Image
              src="/images/maagoi-logo-clean.jpg"
              alt="Maagoi India Pvt. Ltd."
              width={280}
              height={93}
              priority
              className="h-11 w-auto object-contain sm:h-12 lg:h-14"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
            <Link
              href="/"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname === "/"
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname === "/about"
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              About
            </Link>

            {/* Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
                className={`inline-flex whitespace-nowrap items-center gap-1 border-b-2 py-1 text-sm font-medium transition-colors ${
                  pathname.startsWith("/services")
                    ? "border-gold-500 text-navy-900 font-semibold"
                    : "border-transparent text-ink-600 hover:text-navy-900"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3">
                  <div className="rounded-xl border border-ivory-300 bg-white p-5 shadow-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-ivory-200 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                        Integrated Corporate Capabilities
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-medium text-navy-900 hover:text-gold-600"
                      >
                        View all services →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICE_MENU.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-ivory-100"
                          >
                            <div className="mt-0.5 rounded-lg bg-gold-500/10 p-2 text-gold-600 group-hover:bg-gold-500 group-hover:text-white">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-navy-900">
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-xs leading-snug text-ink-600">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                      <Link
                        href="/hyderabad"
                        className="group flex items-start gap-3 rounded-lg bg-navy-900 p-3 text-white transition-colors hover:bg-navy-800"
                      >
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                            Headquarters
                          </div>
                          <div className="mt-0.5 text-sm font-semibold">
                            Hyderabad &amp; Telangana MICE
                          </div>
                          <p className="mt-0.5 text-xs text-ivory-200/80">
                            HICC, HITEX &amp; Genome Valley corporate delivery.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/portfolio"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname === "/portfolio"
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/industries"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname === "/industries"
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              Industries
            </Link>
            <Link
              href="/insights"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname.startsWith("/insights")
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className={`whitespace-nowrap border-b-2 py-1 text-[13px] font-medium transition-colors xl:text-sm ${
                pathname === "/contact"
                  ? "border-gold-500 text-navy-900 font-semibold"
                  : "border-transparent text-ink-600 hover:text-navy-900"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Emerald CTA */}
          <div className="hidden shrink-0 lg:flex">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_click", { label: "header_proposal" })}
              className="inline-flex min-h-[40px] whitespace-nowrap items-center gap-2 rounded-md bg-gold-500 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-gold-600 xl:px-5 xl:text-sm"
            >
              <span>Get a Proposal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Compact Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
              onClick={() => trackEvent("phone_click", { location: "mobile_header" })}
              aria-label="Call Maagoi India"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-ivory-300 bg-ivory-100 text-navy-900"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy-900 text-white"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile App-Like Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-navy-950 text-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-4 pt-safe">
            <span className="font-heading text-base font-semibold tracking-tight">
              Maagoi India Pvt. Ltd.
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6">
            <nav className="space-y-1">
              <Link
                href="/"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                About Us
              </Link>

              <div className="border-b border-white/10 py-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                  className="flex min-h-[48px] w-full items-center justify-between py-2 text-base font-medium"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 text-gold-400 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-1 pl-3 pb-2">
                    {SERVICE_MENU.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm text-ivory-200/90 hover:bg-navy-800"
                      >
                        {s.title}
                      </Link>
                    ))}
                    <Link
                      href="/hyderabad"
                      className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-gold-400 hover:bg-navy-800"
                    >
                      Hyderabad & Telangana MICE
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/portfolio"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                Event Highlights
              </Link>
              <Link
                href="/industries"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                Industries Served
              </Link>
              <Link
                href="/insights"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                Insights & Guides
              </Link>
              <Link
                href="/contact"
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 text-base font-medium"
              >
                Contact Us
              </Link>
            </nav>

            <div className="mt-8 space-y-3">
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("cta_click", { label: "mobile_drawer_proposal" })
                }
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-white"
              >
                Get a Proposal
              </Link>
              <a
                href={COMPANY.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "mobile_drawer" })
                }
                className="flex min-h-[48px] w-full items-center justify-center rounded-md border border-white/25 px-5 py-3 text-sm font-medium text-white"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
