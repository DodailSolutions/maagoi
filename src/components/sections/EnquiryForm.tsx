"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  COUNTRY_DIAL_OPTIONS,
  formatNationalDigits,
  normalizeNationalInput,
  validatePhoneNumber,
} from "@/lib/phone";

interface EnquiryFormProps {
  defaultEventType?: string;
  compact?: boolean;
}

const EVENT_TYPES = [
  "Corporate Annual Day / Gala",
  "MICE Conference / Convention",
  "Dealer Meet / Channel Summit",
  "Product Launch",
  "Destination Offsite / Incentive Tour",
  "Team Building / Employee Engagement",
  "Exhibition Stall & Trade Show",
  "Corporate Training Program",
  "Business Auxiliary / Procurement",
];

const ATTENDEE_RANGES = [
  "Under 50 delegates",
  "50 – 150 delegates",
  "150 – 400 delegates",
  "400 – 800 delegates",
  "800+ delegates",
];

const BUDGET_RANGES = [
  "₹3 Lakhs – ₹10 Lakhs",
  "₹10 Lakhs – ₹25 Lakhs",
  "₹25 Lakhs – ₹50 Lakhs",
  "₹50 Lakhs – ₹1 Crore+",
  "To be scoped during consultation",
];

export function EnquiryForm({
  defaultEventType = "",
  compact = false,
}: EnquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    phoneDial: "+91",
    eventType: defaultEventType || EVENT_TYPES[0],
    attendees: ATTENDEE_RANGES[1],
    eventDate: "",
    location: "",
    budget: BUDGET_RANGES[4],
    requirements: "",
  });

  const [phoneTouched, setPhoneTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const phoneCheck = validatePhoneNumber(form.phone, form.phoneDial);

  function handlePhoneChange(rawValue: string) {
    const trimmed = rawValue.trim();
    let nextDial = form.phoneDial;

    if (trimmed.startsWith("+")) {
      const matched = COUNTRY_DIAL_OPTIONS.find(
        (c) => c.dial !== "+" && trimmed.replace(/\s+/g, "").startsWith(c.dial)
      );
      if (matched) nextDial = matched.dial;
    }

    const digits = normalizeNationalInput(rawValue, nextDial);
    const formatted = formatNationalDigits(digits, nextDial);
    setForm((prev) => ({ ...prev, phoneDial: nextDial, phone: formatted }));
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPhoneTouched(true);

    if (!phoneCheck.valid) {
      setStatus("error");
      setMessage(phoneCheck.error || "Please enter a valid phone / WhatsApp number.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const params =
        typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const utmSource = params?.get("utm_source") || "";
      const utmMedium = params?.get("utm_medium") || "";
      const utmCampaign = params?.get("utm_campaign") || "";
      const referrerUrl = typeof document !== "undefined" ? document.referrer : "";

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          phone: phoneCheck.formatted,
          utmSource,
          utmMedium,
          utmCampaign,
          referrerUrl,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setMessage(
        data.message ||
          "Thank you. Our corporate events desk will respond within 4 business hours."
      );
      trackEvent("form_submit", {
        event_type: form.eventType,
        attendees: form.attendees,
      });
    } catch {
      setStatus("error");
      setMessage("Network error while submitting. Please call +91 89781 66993 or email events@maagoi.com.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-gold-500/40 bg-ivory-50 p-8 text-navy-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-xl font-semibold">
              Corporate Proposal Request Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{message}</p>
            {referenceId && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-navy-900">
                Reference ID: {referenceId}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/918978166993?text=${encodeURIComponent(
                  `Hello Maagoi India, I just submitted corporate enquiry ${referenceId || ""} for ${form.company} (${form.eventType}). My contact: ${phoneCheck.formatted || form.phone}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center rounded-sm bg-gold-500 px-4 py-2 text-xs font-semibold text-white hover:bg-gold-600"
              >
                Fast-Track on WhatsApp ↗
              </a>
              {referenceId && (
                <Link
                  href={`/portal?ref=${encodeURIComponent(referenceId)}&email=${encodeURIComponent(
                    form.email
                  )}`}
                  className="inline-flex min-h-[42px] items-center rounded-sm bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  Open Client E-Office Portal ↗
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setForm((prev) => ({ ...prev, requirements: "" }));
                }}
                className="inline-flex min-h-[42px] items-center rounded-sm border border-navy-900/20 px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-navy-900/5"
              >
                Submit Another Requirement
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-ivory-300 bg-ivory-50 p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-company" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Company / Organisation *
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name"
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Corporate Email *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Phone / WhatsApp *
          </label>
          <div className="mt-1.5 flex gap-1.5">
            <select
              aria-label="Country code"
              value={form.phoneDial}
              onChange={(e) => {
                const nextDial = e.target.value;
                const digits = normalizeNationalInput(form.phone, nextDial);
                setForm((prev) => ({
                  ...prev,
                  phoneDial: nextDial,
                  phone: formatNationalDigits(digits, nextDial),
                }));
              }}
              className="min-h-[44px] w-[116px] shrink-0 rounded-sm border border-ivory-300 bg-white px-2 text-xs font-medium text-navy-900 focus:border-navy-900 focus:outline-none"
            >
              {COUNTRY_DIAL_OPTIONS.map((c) => (
                <option key={c.code} value={c.dial}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              value={form.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={() => setPhoneTouched(true)}
              placeholder={form.phoneDial === "+91" ? "98XXX XXXXX" : "Phone number"}
              aria-invalid={phoneTouched && !phoneCheck.valid}
              className={`min-h-[44px] w-full rounded-sm border bg-white px-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:outline-none ${
                phoneTouched && !phoneCheck.valid
                  ? "border-red-500 focus:border-red-600"
                  : phoneCheck.valid
                    ? "border-gold-500 focus:border-gold-600"
                    : "border-ivory-300 focus:border-navy-900"
              }`}
            />
          </div>
          {phoneCheck.valid ? (
            <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-gold-600">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Verified format • {phoneCheck.formatted}</span>
            </p>
          ) : phoneTouched && phoneCheck.error ? (
            <p className="mt-1 text-[11px] font-medium text-red-600">{phoneCheck.error}</p>
          ) : (
            <p className="mt-1 text-[11px] text-ink-400">
              Auto-formats Indian &amp; international numbers for WhatsApp/call.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-type" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Event / Service Type
          </label>
          <select
            id="enquiry-type"
            name="eventType"
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-attendees" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Expected Attendees
          </label>
          <select
            id="enquiry-attendees"
            name="attendees"
            value={form.attendees}
            onChange={(e) => setForm({ ...form, attendees: e.target.value })}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
          >
            {ATTENDEE_RANGES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <>
            <div>
              <label htmlFor="enquiry-date" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                Preferred Event Date
              </label>
              <input
                id="enquiry-date"
                name="eventDate"
                type="date"
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="enquiry-location" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                Event Location / City
              </label>
              <input
                id="enquiry-location"
                name="location"
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g., Hyderabad, Goa, Bengaluru"
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="enquiry-budget" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
                Estimated Budget
              </label>
              <select
                id="enquiry-budget"
                name="budget"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="mt-1.5 min-h-[44px] w-full rounded-sm border border-ivory-300 bg-white px-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              >
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-requirements" className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
            Requirements & Objectives *
          </label>
          <textarea
            id="enquiry-requirements"
            name="requirements"
            required
            rows={compact ? 3 : 4}
            value={form.requirements}
            onChange={(e) => setForm({ ...form, requirements: e.target.value })}
            placeholder="Share your event goals, venue preferences, travel/accommodation needs, or procurement scope..."
            className="mt-1.5 w-full rounded-sm border border-ivory-300 bg-white p-3.5 text-sm text-navy-900 placeholder:text-ink-400 focus:border-navy-900 focus:outline-none"
          />
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-sm border border-terracotta-500/40 bg-terracotta-500/10 p-3 text-xs text-terracotta-600"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-600">
          GST-compliant corporate billing • NDA & audit-ready documentation
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] w-full shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-sm bg-navy-900 px-7 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-navy-800 disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>{status === "submitting" ? "Submitting..." : "Submit Proposal Request"}</span>
        </button>
      </div>
    </form>
  );
}
