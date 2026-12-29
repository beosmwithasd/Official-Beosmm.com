import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { calculatorsData, getCalculatorBySlug } from "@/config/calculators";
import { getServiceBySlug } from "@/config/services";
import { getArticleBySlug } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import MarketingCalculatorWidget from "@/components/MarketingCalculatorWidget";
import CtaBanner from "@/components/CtaBanner";

export async function generateStaticParams() {
  return calculatorsData.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) {
    return buildPageMetadata({
      title: "Calculator Not Found",
      description: "Requested tool not found.",
      path: `/tools/${params.slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: calc.seoTitle,
    description: calc.metaDescription,
    path: `/tools/${calc.slug}`,
  });
}

export default function CalculatorDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) {
    notFound();
  }

  const relatedService = getServiceBySlug(calc.relatedServiceSlug);
  const relatedArticle = getArticleBySlug(calc.relatedArticleSlug);
  const otherCalculators = calculatorsData.filter((c) => c.slug !== calc.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calc.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-14">
        <div>
          <Breadcrumbs
            items={[
              { label: "Free Tools", href: "/tools" },
              { label: calc.shortTitle },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              {calc.badge}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
              {calc.title}
            </h1>
            <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {calc.description}
            </p>
          </div>
        </div>

        {/* Interactive Calculator */}
        <MarketingCalculatorWidget slug={calc.slug} />

        {/* Formula, Explanation & Worked Example */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E50914]/30 bg-[#E50914]/5 p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                {calc.formulaLabel}
              </span>
              <p className="font-mono text-sm sm:text-base font-bold text-[#050505] dark:text-white">
                {calc.formulaEquation}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#050505] dark:text-white">
                How This Metric Works
              </h2>
              {calc.explanation.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                Worked Example
              </h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <strong className="text-[#050505] dark:text-white">Scenario:</strong>{" "}
                {calc.example.scenario}
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#E50914] dark:text-[#FF3030]">
                {calc.example.calculation}
              </p>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <strong className="text-[#050505] dark:text-white">Takeaway:</strong>{" "}
                {calc.example.takeaway}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 card-surface space-y-4">
              <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
                Strategic Benchmarks
              </h2>
              <ul className="space-y-3">
                {calc.benchmarks.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedService && (
              <div className="relative overflow-hidden rounded-2xl bg-[#0F121D] text-white p-6 space-y-3">
                <Image
                  src="/images/backgrounds/cta-growth-bg.jpg"
                  alt=""
                  fill
                  className="object-cover opacity-55 pointer-events-none"
                  sizes="450px"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B0D16]/75 to-[#4A0B14]/75 pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-200">
                    Improve This Metric
                  </span>
                  <h3 className="text-xl font-bold">
                    {relatedService.title}
                  </h3>
                  <p className="text-xs text-neutral-200 leading-relaxed">
                    {relatedService.tagline}
                  </p>
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#050505] px-4 py-2.5 text-xs font-bold hover:bg-[#F5F5F5]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#E50914]" />
                  </Link>
                </div>
              </div>
            )}

            {relatedArticle && (
              <Link
                href={`/insights/${relatedArticle.slug}`}
                className="block rounded-2xl p-6 card-surface space-y-2 group"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                  Recommended Reading
                </span>
                <h3 className="font-display text-base font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                  {relatedArticle.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E50914]">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E50914]">
            <HelpCircle className="h-4 w-4" />
            <span>Calculator FAQs</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {calc.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] p-5 space-y-2"
              >
                <h3 className="font-display text-base font-bold text-[#050505] dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Calculators */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-black text-[#050505] dark:text-white">
            More Free Marketing Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherCalculators.map((other) => (
              <Link
                key={other.slug}
                href={`/tools/${other.slug}`}
                className="rounded-2xl p-4 card-surface space-y-1.5 group"
              >
                <p className="font-display text-sm font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                  {other.shortTitle}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E50914]">
                  Open <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner />
      </div>
    </>
  );
}
