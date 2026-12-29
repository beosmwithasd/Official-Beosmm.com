import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calculator, CheckCircle2, HelpCircle, Layers } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/config/services";
import { getCalculatorBySlug } from "@/config/calculators";
import { getArticleBySlug } from "@/lib/cms";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import CtaBanner from "@/components/CtaBanner";

export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${params.slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  const relatedArticles = service.relatedArticleSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const relatedTools = service.relatedToolSlugs
    .map((slug) => getCalculatorBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.pillar,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const faqSchema =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero Header */}
      <section className="relative bg-hero-light dark:bg-hero-dark border-b border-slate-200/80 dark:border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-light dark:bg-grid-pattern opacity-60 dark:opacity-35 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20 relative z-10 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.shortTitle },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full border border-rose-200 dark:border-white/20 bg-white/90 dark:bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#E50914] dark:text-white">
              {service.heroBadge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
              {service.tagline}
            </p>
            <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="btn-brand"
              >
                <span>{service.ctaText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/25 bg-white dark:bg-white/10 hover:border-[#E50914] hover:text-[#E50914] dark:hover:bg-white dark:hover:text-slate-950 px-5 py-3.5 text-sm font-bold text-slate-900 dark:text-white transition-all"
              >
                <Calculator className="h-4 w-4 text-[#E50914]" />
                <span>Free Marketing Calculators</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="py-14 md:py-20 px-4 md:px-6 max-w-7xl mx-auto space-y-20">
        {/* Key Benefits */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Strategic Advantages
            </span>
            <h2 className="font-display text-3xl font-black text-[#050505] dark:text-white">
              Why Partner With BeOSMM for {service.shortTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.benefits.map((b) => (
              <div key={b.title} className="rounded-2xl p-6 sm:p-7 card-surface space-y-2.5">
                <h3 className="font-display text-xl font-bold text-[#050505] dark:text-white">
                  {b.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables + Working Process */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E50914]">
              <Layers className="h-4 w-4" />
              <span>Included Deliverables</span>
            </div>
            <h2 className="font-display text-2xl font-black text-[#050505] dark:text-white">
              What You Receive
            </h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Execution Roadmap
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
                Our Working Process
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.process.map((step) => (
                <div key={step.step} className="rounded-2xl p-6 card-surface space-y-2">
                  <span className="font-mono text-xs font-bold text-[#E50914]">
                    STEP {step.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Calculators */}
        {relatedTools.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display text-2xl font-black text-[#050505] dark:text-white">
              Helpful Calculators for {service.shortTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="rounded-2xl p-5 card-surface space-y-2 group"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914]">
                    Free Tool
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                    {tool.shortTitle}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    {tool.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-7 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E50914]">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.faqs.map((faq) => (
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
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-black text-[#050505] dark:text-white">
                Related Insights
              </h2>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#E50914] hover:underline"
              >
                All Articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        )}

        <CtaBanner
          headline={`Ready to Scale With ${service.shortTitle}?`}
          description="Share your goals, current channels, and timeline to receive a tailored growth recommendation."
          ctaText={service.ctaText}
          ctaHref={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
        />
      </div>
    </>
  );
}
