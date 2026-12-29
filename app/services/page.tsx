import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { homepageServices, servicesData } from "@/config/services";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Digital Growth Services | Paid Media, SEO, Social & Web Development",
  description:
    "Explore BeOSMM's digital marketing and web development services: Performance Marketing, Google Ads, Meta Ads, LinkedIn Ads, SEO, Social Media Management, and Website Development.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Services" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              BeOSMM Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
              From Strategy to Real Business Growth.
            </h1>
            <p className="text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              Every engagement aligns traffic channels, conversion architecture, and analytics around qualified leads and sustainable ROI.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
            <Image
              src="/images/services/digital-strategy.jpg"
              alt="BeOSMM digital marketing and web growth strategy"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </div>
        </div>
      </div>

      {/* 4 Core Service Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {homepageServices.map((pillar) => (
          <Link
            key={pillar.title}
            href={pillar.href}
            className="group rounded-3xl p-7 sm:p-8 card-surface space-y-4 shadow-card-light dark:shadow-card-dark"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E50914]">
                <Layers className="h-4 w-4" />
                Core Pillar
              </span>
              <ArrowRight className="h-5 w-5 text-neutral-400 group-hover:text-[#E50914] group-hover:translate-x-1 transition-all" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
              {pillar.title}
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {pillar.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {pillar.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-lg bg-[#F5F5F5] dark:bg-white/[0.06] px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  {h}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </section>

      {/* All 7 Specialized Service Landing Pages */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            Specialized Capabilities
          </span>
          <h2 className="font-display text-3xl font-black text-[#050505] dark:text-white">
            Dedicated Service Specifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.slug}
              className="rounded-2xl p-6 card-surface flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                  {service.heroBadge}
                </span>
                <h3 className="font-display text-xl font-bold text-[#050505] dark:text-white">
                  {service.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {service.deliverables.slice(0, 3).map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#E50914] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-between rounded-xl border border-neutral-200 dark:border-white/15 px-4 py-2.5 text-xs font-bold text-[#050505] dark:text-white hover:border-[#E50914] hover:text-[#E50914] transition-colors"
              >
                <span>Explore {service.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
