"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";

const CONSENT_KEY = "maagoi_analytics_consent";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("maagoi-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("maagoi-consent-change", callback);
  };
}

function getSnapshot(): "granted" | "denied" | "unset" {
  const saved = window.localStorage.getItem(CONSENT_KEY);
  if (saved === "granted" || saved === "denied") return saved;
  return "unset";
}

function getServerSnapshot(): "server" {
  return "server";
}

interface AnalyticsConsentProps {
  gaMeasurementId?: string;
  gtmId?: string;
}

export function AnalyticsConsent({
  gaMeasurementId,
  gtmId: gtmPropId,
}: AnalyticsConsentProps = {}) {
  const consentState = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const gaId = gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gtmId = gtmPropId || process.env.NEXT_PUBLIC_GTM_ID;

  useEffect(() => {
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => {});
    }
  }, []);

  const handleChoice = (choice: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(new Event("maagoi-consent-change"));
  };

  return (
    <>
      {consentState === "granted" && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consentState === "granted" && gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}

      {consentState === "unset" && (
        <aside
          aria-label="Privacy and analytics consent"
          className="fixed bottom-20 left-4 right-4 z-40 mx-auto max-w-xl rounded-md border border-ivory-300 bg-navy-950 p-4 text-ivory-100 shadow-2xl md:bottom-6 md:left-auto md:right-6"
        >
          <p className="text-xs leading-relaxed text-ivory-200/90">
            We use essential storage and, with your consent, privacy-friendly analytics to
            measure corporate enquiry journeys. Read our{" "}
            <Link href="/privacy" className="text-gold-400 underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="min-h-[38px] rounded-sm border border-ivory-50/20 px-3 py-1.5 text-xs font-medium text-ivory-200 hover:bg-navy-800"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="min-h-[38px] rounded-sm bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-gold-600"
            >
              Accept Analytics
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
