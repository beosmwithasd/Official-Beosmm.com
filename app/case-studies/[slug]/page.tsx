import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { getCaseStudyBySlug, getPublishedCaseStudies } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";

export async function generateStaticParams() {
  return getPublishedCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) {
    return buildPageMetadata({
      title: "Case Study Not Found",
      description: "Case study not found.",
      path: `/case-studies/${params.slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${cs.title} | BeOSMM Case Study`,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) {
    notFound();
  }

  const sections = [
    { label: "01. Business Challenge", data: cs.challenge },
    { label: "02. Marketing Strategy", data: cs.strategy },
    { label: "03. Execution", data: cs.execution },
    { label: "04. Campaign Performance", data: cs.campaignPerformance },
    { label: "05. Measurable Results", data: cs.measurableResults },
  ];

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-5xl mx-auto space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: "Case Studies", href: "/case-studies" },
            { label: cs.title },
          ]}
        />

        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            {cs.category} • {cs.timeline}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            {cs.title}
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {cs.summary}
          </p>
        </div>
      </div>

      {cs.metrics.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {cs.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl p-6 card-surface space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                {m.label}
              </span>
              <p className="font-display text-3xl font-black text-[#E50914]">
                {m.value}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {m.description}
              </p>
            </div>
          ))}
        </section>
      )}

      <div className="space-y-8">
        {sections.map(({ label, data }) => (
          <section key={label} className="rounded-3xl p-7 card-surface space-y-4">
            <span className="font-mono text-xs font-bold text-[#E50914]">{label}</span>
            <h2 className="font-display text-2xl font-bold text-[#050505] dark:text-white">
              {data.headline}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {data.description}
            </p>
            {data.bulletPoints.length > 0 && (
              <ul className="space-y-2 pt-1">
                {data.bulletPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                    <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {cs.keyLearnings.length > 0 && (
          <section className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-7 space-y-4">
            <span className="font-mono text-xs font-bold text-[#E50914]">
              06. Key Learnings
            </span>
            <ul className="space-y-2.5">
              {cs.keyLearnings.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <CtaBanner />
    </div>
  );
}
