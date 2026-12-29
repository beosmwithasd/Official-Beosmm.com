import { Suspense } from "react";
import { getPublishedArticles } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import InsightsExplorer from "@/components/InsightsExplorer";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata = buildPageMetadata({
  title: "Insights & Articles | Digital Marketing, AI, Tech & Growth",
  description:
    "Explore BeOSMM's editorial library covering Google Ads, Meta Ads, technical SEO, AI tools, technology guides, career skills, and personal growth.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getPublishedArticles();

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-14">
      <div>
        <Breadcrumbs items={[{ label: "Insights" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            BeOSMM Editorial Hub
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            Knowledge That Moves You Forward.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            In-depth playbooks, frameworks, and technical guides across digital marketing, artificial intelligence, web technology, career leverage, and personal growth.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="text-sm text-slate-500">Loading articles...</div>}>
        <InsightsExplorer articles={articles} syncUrlParams />
      </Suspense>

      <div className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            Newsletter
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
            Get New Playbooks in Your Inbox.
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Practical digital marketing, AI workflow, and technology briefings—zero spam.
          </p>
        </div>
        <div className="lg:col-span-6">
          <NewsletterForm source="insights_hub" />
        </div>
      </div>
    </div>
  );
}
