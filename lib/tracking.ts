"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export type ConsentStatus = "accepted" | "rejected" | "unset";

export const CONSENT_STORAGE_KEY = "beosmm-cookie-consent";

export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return "unset";
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (stored === "accepted" || stored === "rejected") return stored;
  return "unset";
}

function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const consent = getConsentStatus();
  if (consent === "rejected") return;

  if (process.env.NODE_ENV !== "production") {
    console.info(`[BeOSMM Analytics] ${eventName}`, params);
  }

  if (process.env.NEXT_PUBLIC_GTM_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  if (typeof window.gtag === "function" && process.env.NEXT_PUBLIC_GA_ID) {
    window.gtag("event", eventName, params);
  }
}

export const tracking = {
  leadFormSubmission: (data: { service: string; budget: string }) => {
    trackEvent("lead_form_submission", data);
  },
  consultationClick: (label: string, location: string) => {
    trackEvent("consultation_button_click", { label, location });
  },
  whatsappClick: (location: string) => {
    trackEvent("whatsapp_click", { location });
  },
  emailClick: (email: string, location: string) => {
    trackEvent("email_click", { email, location });
  },
  newsletterSubscription: (source: string) => {
    trackEvent("newsletter_subscription", { source });
  },
  resourceDownload: (resourceId: string, category: string) => {
    trackEvent("resource_download", { resource_id: resourceId, category });
  },
};
