"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Building2,
  GraduationCap,
  Compass,
  Award,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-ivory-200">
      {/* Pre-Footer Royal Navy CTA Band matching reference */}
      <div className="border-b border-white/10 bg-navy-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-md">
            <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
              Let&apos;s Create Your Next Memorable Event
            </h2>
            <p className="mt-2 text-sm text-ivory-200/80">
              Tell us about your event, and our team will craft a tailored plan for a
              seamless and impactful experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Link
              href="/services/corporate-events"
              className="flex flex-col items-center gap-2 text-center text-xs font-medium text-ivory-100 hover:text-gold-400"
            >
              <Building2 className="h-6 w-6 text-ivory-100" aria-hidden="true" />
              <span>Corporate Events</span>
            </Link>
            <Link
              href="/services/corporate-training"
              className="flex flex-col items-center gap-2 text-center text-xs font-medium text-ivory-100 hover:text-gold-400"
            >
              <GraduationCap className="h-6 w-6 text-ivory-100" aria-hidden="true" />
              <span>Training Programmes</span>
            </Link>
            <Link
              href="/services/destination-management"
              className="flex flex-col items-center gap-2 text-center text-xs font-medium text-ivory-100 hover:text-gold-400"
            >
              <Compass className="h-6 w-6 text-ivory-100" aria-hidden="true" />
              <span>Tours & Destination</span>
            </Link>
            <Link
              href="/services/mice-management"
              className="flex flex-col items-center gap-2 text-center text-xs font-medium text-ivory-100 hover:text-gold-400"
            >
              <Award className="h-6 w-6 text-ivory-100" aria-hidden="true" />
              <span>MICE & Exhibitions</span>
            </Link>
          </div>

          <Link
            href="/contact"
            onClick={() => trackEvent("cta_click", { label: "prefooter_proposal" })}
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gold-600"
          >
            <span>Get a Proposal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-md bg-white px-4 py-2.5 shadow-xs"
              aria-label="Maagoi India Home"
            >
              <Image
                src="/images/maagoi-logo-clean.jpg"
                alt="Maagoi India Pvt. Ltd."
                width={280}
                height={93}
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-200/80">
              A corporate event, MICE, and destination management company delivering
              impactful, compliant, and seamless experiences for leading brands since{" "}
              {COMPANY.establishedYear}.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
              <a
                href={COMPANY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-3 py-1.5 hover:border-gold-400 hover:text-gold-400"
              >
                LinkedIn
              </a>
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-3 py-1.5 hover:border-gold-400 hover:text-gold-400"
              >
                Facebook
              </a>
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-3 py-1.5 hover:border-gold-400 hover:text-gold-400"
              >
                Instagram
              </a>
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-3 py-1.5 hover:border-gold-400 hover:text-gold-400"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link href="/" className="hover:text-gold-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-gold-400">
                  Event Highlights
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-gold-400">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-gold-400">
                  Insights & Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Our Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link href="/services/corporate-events" className="hover:text-gold-400">
                  Corporate Event Management
                </Link>
              </li>
              <li>
                <Link href="/services/mice-management" className="hover:text-gold-400">
                  MICE & Exhibitions
                </Link>
              </li>
              <li>
                <Link href="/services/destination-management" className="hover:text-gold-400">
                  Tours & Destination Management
                </Link>
              </li>
              <li>
                <Link href="/services/corporate-training" className="hover:text-gold-400">
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link href="/services/business-auxiliary" className="hover:text-gold-400">
                  Business Auxiliary Services
                </Link>
              </li>
              <li>
                <Link href="/hyderabad" className="hover:text-gold-400">
                  Hyderabad & Telangana MICE
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <div className="space-y-1">
                  <a
                    href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                    onClick={() => trackEvent("phone_click", { location: "footer" })}
                    className="block hover:text-gold-400"
                  >
                    {COMPANY.contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:${COMPANY.contact.secondaryPhoneRaw}`}
                    onClick={() => trackEvent("phone_click", { location: "footer" })}
                    className="block hover:text-gold-400"
                  >
                    {COMPANY.contact.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.contact.emails.events}`}
                  className="hover:text-gold-400"
                >
                  {COMPANY.contact.emails.events}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ivory-200/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/privacy" className="hover:text-gold-400">
              Privacy Policy
            </Link>
            <span>•</span>
            <span>Hyderabad • Pan-India • Asia</span>
            <span>•</span>
            <span className="text-ivory-200/80">
              Developed by{" "}
              <a
                href="https://www.dodail.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-400 underline-offset-2 hover:underline"
              >
                Dodail Solutions
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
