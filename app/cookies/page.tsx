import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Cookie Policy — BeOSMM",
  description: "Information on essential preferences and optional analytics cookies used on beosmm.com.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-4xl mx-auto space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
        <h1 className="font-display text-4xl font-black tracking-tight text-[#050505] dark:text-white">
          Cookie Policy
        </h1>
        <p className="mt-2 text-xs text-neutral-500">
          Effective Date: December 2026 • {siteConfig.brandName} ({siteConfig.domain})
        </p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            1. Essential Storage
          </h2>
          <p>
            BeOSMM stores lightweight browser preferences (such as light/dark theme selection and your cookie consent choice) locally so the interface behaves consistently across visits.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            2. Optional Analytics Cookies
          </h2>
          <p>
            When enabled in our environment configuration and accepted via the consent banner, BeOSMM may load Google Analytics 4, Google Tag Manager, and Microsoft Clarity to measure article readership, tool engagement, and inquiry conversions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            3. Managing Your Preferences
          </h2>
          <p>
            You can clear site data or disable cookies through your browser settings at any time. Selecting &ldquo;Essential Only&rdquo; in our privacy banner prevents optional analytics scripts from loading.
          </p>
        </section>
      </div>
    </div>
  );
}
