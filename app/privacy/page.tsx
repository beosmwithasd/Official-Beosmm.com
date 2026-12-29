import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy Policy — BeOSMM",
  description: "Privacy Policy explaining how BeOSMM collects, uses, and protects information submitted through beosmm.com.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-4xl mx-auto space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="font-display text-4xl font-black tracking-tight text-[#050505] dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-neutral-500">
          Effective Date: December 2026 • {siteConfig.brandName} ({siteConfig.domain})
        </p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            1. Information We Collect
          </h2>
          <p>
            When you submit a business inquiry or subscribe to our newsletter on {siteConfig.domain}, we collect only the details you voluntarily provide—such as your full name, email address, phone number, company name, website URL, and project inquiry details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            2. How We Use Information
          </h2>
          <p>
            Information submitted via contact forms is used solely to review your request and respond regarding BeOSMM services. Newsletter email addresses are used to deliver editorial updates and resources you requested. We never sell or rent personal contact information to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            3. Analytics &amp; Consent
          </h2>
          <p>
            Optional analytics tools (such as Google Analytics 4, Google Tag Manager, or Microsoft Clarity) load only when configured and consented to via our privacy banner. For cookie details, please see our Cookie Policy.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            4. Data Requests &amp; Contact
          </h2>
          <p>
            You may request access, correction, or deletion of your submitted contact information at any time by emailing{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-[#E50914] underline">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
