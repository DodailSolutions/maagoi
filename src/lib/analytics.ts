"use client";

export type AnalyticsEventName =
  | "cta_click"
  | "form_submit"
  | "phone_click"
  | "whatsapp_click"
  | "service_engagement"
  | "portfolio_filter";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  const consent = window.localStorage.getItem("maagoi_analytics_consent");
  if (consent !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}
