import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions — BeOSMM",
  description: "Terms and Conditions governing use of BeOSMM editorial content, calculators, resources, and consulting inquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-4xl mx-auto space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <h1 className="font-display text-4xl font-black tracking-tight text-[#050505] dark:text-white">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs text-neutral-500">
          Effective Date: December 2026 • {siteConfig.brandName} ({siteConfig.domain})
        </p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            1. Educational Content &amp; Tools
          </h2>
          <p>
            Articles, calculators, templates, and checklists published on {siteConfig.domain} are provided for informational and educational purposes. While we strive for mathematical and strategic accuracy, business outcomes depend on market conditions, budgets, and execution.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            2. Service Engagements
          </h2>
          <p>
            Submitting a contact inquiry does not establish a client-agency agreement. Formal deliverables, timelines, and commercial terms are established separately in writing upon mutual agreement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            3. Intellectual Property
          </h2>
          <p>
            Original articles, branding, code, and resource assets published on {siteConfig.domain} belong to {siteConfig.brandName}. Downloadable templates and checklists may be used internally for your business or personal workflows, but may not be republished or resold as standalone products.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            4. Contact
          </h2>
          <p>
            Questions regarding these terms can be directed to{" "}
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
