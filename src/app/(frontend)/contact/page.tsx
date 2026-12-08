import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Request a Corporate Event Proposal",
  description:
    "Contact Maagoi India's corporate events desk in Hyderabad. Call +91 89781 66993, message on WhatsApp, or submit your corporate event, MICE, or destination brief.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-ivory-50 sm:py-24">
        <Container>
          <Breadcrumbs items={[{ name: "Contact", url: "/contact" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Corporate Events & MICE Desk
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Talk to Our Corporate Event Team
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Share your event scope, expected delegates, and preferred dates. Our team responds
            with a structured execution plan and budget estimate.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-7">
                <h2 className="font-heading text-xl font-semibold text-navy-900">
                  Direct Corporate Contacts
                </h2>
                <div className="mt-6 space-y-5 text-sm text-ink-600">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy-900">Phone / Leadership Desk</p>
                      <a
                        href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                        className="mt-1 block hover:text-navy-900"
                      >
                        {COMPANY.contact.primaryPhone} ({COMPANY.founder.name})
                      </a>
                      <a
                        href={`tel:${COMPANY.contact.secondaryPhoneRaw}`}
                        className="mt-0.5 block hover:text-navy-900"
                      >
                        {COMPANY.contact.secondaryPhone}
                      </a>
                      <p className="mt-1 text-xs text-ink-400">
                        Corporate Events Desk: {COMPANY.contact.corporateDeskPhones.join(" / ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy-900">Email</p>
                      <a
                        href={`mailto:${COMPANY.contact.emails.events}`}
                        className="mt-1 block hover:text-navy-900"
                      >
                        {COMPANY.contact.emails.events}
                      </a>
                      <a
                        href={`mailto:${COMPANY.contact.emails.founder}`}
                        className="mt-0.5 block hover:text-navy-900"
                      >
                        {COMPANY.contact.emails.founder}
                      </a>
                      <a
                        href={`mailto:${COMPANY.contact.emails.desk}`}
                        className="mt-0.5 block hover:text-navy-900"
                      >
                        {COMPANY.contact.emails.desk}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy-900">Corporate Head Office</p>
                      <p className="mt-1 leading-relaxed">{COMPANY.address.full}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy-900">Response SLA</p>
                      <p className="mt-1">
                        Corporate RFPs and proposals acknowledged within 4 business hours.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 border-t border-ivory-200 pt-6">
                  <a
                    href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-navy-900 px-4 text-xs font-semibold text-ivory-50 hover:bg-navy-800"
                  >
                    <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={COMPANY.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-gold-500 px-4 text-xs font-semibold text-white hover:bg-gold-600"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
