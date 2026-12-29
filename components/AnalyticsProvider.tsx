"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CONSENT_STORAGE_KEY, type ConsentStatus } from "@/lib/tracking";

export default function AnalyticsProvider() {
  const [consent, setConsent] = useState<ConsentStatus>("unset");
  const [mounted, setMounted] = useState(false);

  const { gaId, gtmId, clarityId } = siteConfig.analytics;
  const hasAnyAnalytics = Boolean(gaId || gtmId || clarityId);

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "rejected") {
      setConsent(saved);
    }
  }, []);

  const updateConsent = (next: "accepted" | "rejected") => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, next);
    setConsent(next);
  };

  const allowTracking = consent === "accepted";

  return (
    <>
      {allowTracking && gtmId && (
        <Script
          id="beosmm-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      )}

      {allowTracking && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script
            id="beosmm-ga4"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}', { anonymize_ip: true });`,
            }}
          />
        </>
      )}

      {allowTracking && clarityId && (
        <Script
          id="beosmm-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarityId}");`,
          }}
        />
      )}

      {mounted && consent === "unset" && hasAnyAnalytics && (
        <aside
          aria-label="Cookie and analytics consent"
          className="fixed bottom-4 right-4 left-4 md:left-auto md:max-w-md z-50 rounded-2xl border border-neutral-200 dark:border-white/15 bg-white/95 dark:bg-[#151515]/95 backdrop-blur-xl p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E50914]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Privacy & Analytics</span>
            </div>
            <button
              type="button"
              onClick={() => updateConsent("rejected")}
              className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              aria-label="Decline optional analytics"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
            BeOSMM uses optional analytics cookies (GA4, GTM, Clarity) to measure content quality and conversion performance. Read our{" "}
            <Link href="/cookies" className="underline hover:text-[#E50914]">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateConsent("accepted")}
              className="flex-1 rounded-lg bg-[#E50914] hover:bg-[#FF3030] px-3 py-2 text-xs font-semibold text-white transition-colors"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => updateConsent("rejected")}
              className="flex-1 rounded-lg border border-neutral-300 dark:border-white/15 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
            >
              Essential Only
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
