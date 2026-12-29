import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  FolderDown,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  LineChart,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { homepageServices } from "@/config/services";
import { calculatorsData } from "@/config/calculators";
import { resourcesData } from "@/config/resources";
import { getPublishedArticles, getPublishedCaseStudies } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import HeroVisual from "@/components/HeroVisual";
import ArticleCard from "@/components/ArticleCard";
import InsightsExplorer from "@/components/InsightsExplorer";
import NewsletterForm from "@/components/NewsletterForm";
import CtaBanner from "@/components/CtaBanner";
import MotionReveal from "@/components/MotionReveal";

export const metadata = buildPageMetadata({
  title: `${siteConfig.brandName} | Learn. Build. Grow. — Digital Marketing, AI & Growth`,
  description: siteConfig.description,
  path: "/",
});

const categoryCards = [
  {
    title: "Digital Marketing",
    description:
      "Google Ads, Meta Ads, LinkedIn Ads, technical SEO, lead generation, and analytics frameworks.",
    href: "/digital-marketing",
    icon: TrendingUp,
    badgeClass:
      "bg-rose-50 dark:bg-[#E50914]/15 border-rose-200 dark:border-[#E50914]/30 text-[#E50914] group-hover:bg-[#E50914] group-hover:text-white",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Practical AI tools, automation pipelines, prompt systems, and AI workflows for marketing teams.",
    href: "/ai-technology",
    icon: Bot,
    badgeClass:
      "bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white",
  },
  {
    title: "Technology",
    description:
      "Modern web architecture, Next.js speed engineering, measurement stacks, and tech guides.",
    href: "/ai-technology#technology",
    icon: Cpu,
    badgeClass:
      "bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-600 dark:text-sky-400 group-hover:bg-sky-600 group-hover:text-white",
  },
  {
    title: "Career & Skills",
    description:
      "High-leverage digital capabilities, analytical skills, and sustainable career positioning.",
    href: "/career-skills",
    icon: GraduationCap,
    badgeClass:
      "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white",
  },
  {
    title: "Personal Growth",
    description:
      "Execution systems, decision frameworks, and mindset principles for consistent output.",
    href: "/growth",
    icon: Compass,
    badgeClass:
      "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    title: "Free Resources",
    description:
      "Interactive ROI, ROAS, CPL, CPC, CTR, and CVR calculators plus downloadable checklists.",
    href: "/resources",
    icon: FolderDown,
    badgeClass:
      "bg-orange-50 dark:bg-orange-500/15 border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400 group-hover:bg-orange-600 group-hover:text-white",
  },
];

const digitalMarketingTopics = [
  {
    title: "Google Ads",
    desc: "Intent-tiered search capture, negative keyword hygiene, and clean conversion signals.",
    href: "/services/google-ads",
    icon: Search,
  },
  {
    title: "Meta Ads",
    desc: "Creative testing matrices, Pixel + CAPI integrity, and full-funnel retargeting.",
    href: "/services/meta-ads",
    icon: Target,
  },
  {
    title: "LinkedIn Ads",
    desc: "Role-based B2B targeting, lead generation forms, and account-based demand.",
    href: "/services/linkedin-ads",
    icon: Briefcase,
  },
  {
    title: "SEO",
    desc: "Technical crawl health, semantic topic clusters, AEO, and GEO visibility.",
    href: "/services/seo",
    icon: Globe,
  },
  {
    title: "Social Media Marketing",
    desc: "Channel strategy, content calendars, and audience trust building.",
    href: "/services/social-media-management",
    icon: Share2,
  },
  {
    title: "Performance Marketing",
    desc: "Cross-channel acquisition governed by target CPL, CAC, and break-even ROAS.",
    href: "/services/performance-marketing",
    icon: BarChart3,
  },
  {
    title: "Lead Generation",
    desc: "Offer positioning, high-converting landing pages, and lead qualification flows.",
    href: "/services/performance-marketing",
    icon: Zap,
  },
  {
    title: "Marketing Analytics",
    desc: "GA4, Google Tag Manager, UTM governance, and commercial pipeline attribution.",
    href: "/insights/marketing-analytics-attribution-blueprint",
    icon: LineChart,
  },
];

const aiTechTopics = [
  {
    title: "AI Tools",
    desc: "Evaluated AI assistants and specialized software for research, creative, and ops.",
  },
  {
    title: "AI Automation",
    desc: "Repeatable multi-step workflows connecting forms, reporting, and content pipelines.",
  },
  {
    title: "AI for Marketing",
    desc: "Search query clustering, ad angle synthesis, and structured SEO content briefs.",
  },
  {
    title: "Technology Guides",
    desc: "Clear engineering breakdowns covering Next.js, Core Web Vitals, and tracking.",
  },
  {
    title: "Productivity Tools",
    desc: "Clean operating stacks that eliminate manual friction without tool bloat.",
  },
  {
    title: "Latest Technology Insights",
    desc: "Practical analysis on search shifts, AEO/GEO discovery, and digital ecosystems.",
  },
];

const serviceIconMap = {
  BarChart3,
  Search,
  Share2,
  Layout,
};

export default function HomePage() {
  const articles = getPublishedArticles();
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const supportingArticles = articles
    .filter((a) => a.slug !== featuredArticle?.slug)
    .slice(0, 3);
  const caseStudies = getPublishedCaseStudies();

  return (
    <div className="overflow-x-hidden font-normal">
      {/* ==================================================
          SECTION 1: HERO (Bright Light-First Canvas, Adaptive Dark)
      ================================================== */}
      <section className="relative bg-hero-light dark:bg-hero-dark overflow-hidden border-b border-slate-200/80 dark:border-white/10">
        <div className="absolute inset-0 bg-grid-pattern-light dark:bg-grid-pattern opacity-60 dark:opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 sm:py-20 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 dark:border-white/15 bg-white/90 dark:bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-800 dark:text-white shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E50914]" />
                <span>{siteConfig.tagline}</span>
              </div>

              <div className="space-y-2.5">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-white">
                  Learn. Build.{" "}
                  <span className="text-gradient-brand">Grow.</span>
                </h1>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-700 dark:text-slate-200 tracking-tight pt-1">
                  Your Next Move in the Digital World.
                </p>
              </div>

              <p className="text-sm sm:text-base lg:text-lg font-normal text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Discover practical digital marketing strategies, powerful AI tools,
                technology insights and professional growth solutions designed for
                individuals and businesses.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link href="/insights" className="btn-brand">
                  <span>Explore Insights</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-white/25 bg-white dark:bg-white/10 hover:border-[#E50914] hover:text-[#E50914] dark:hover:bg-white dark:hover:text-slate-950 px-6 py-3.5 text-sm font-bold text-slate-900 dark:text-white transition-all shadow-xs"
                >
                  <span>Grow Your Business</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 2: EXPLORE CATEGORIES
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Explore Categories
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Six Pillars of Modern Digital Growth.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E50914] hover:underline"
            >
              Browse All Topics <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryCards.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <MotionReveal key={cat.title} delay={idx * 0.05}>
                  <Link
                    href={cat.href}
                    className="group block h-full rounded-2xl p-6 card-surface hover:-translate-y-1 shadow-card-light dark:shadow-card-dark"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`h-11 w-11 rounded-xl border flex items-center justify-center transition-colors ${cat.badgeClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#E50914] group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-slate-950 dark:text-white group-hover:text-[#E50914] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
                      {cat.description}
                    </p>
                  </Link>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 3: FEATURED INSIGHTS
      ================================================== */}
      {featuredArticle && (
        <section className="py-16 sm:py-20 bg-[#F8F9FC] dark:bg-[#0E1017] border-b border-slate-200/80 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
            <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                  Featured Insights
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Knowledge That Moves You Forward.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E50914] hover:underline"
              >
                Explore Editorial Library <ArrowRight className="h-4 w-4" />
              </Link>
            </MotionReveal>

            <ArticleCard article={featuredArticle} featured />

            {supportingArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {supportingArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ==================================================
          SECTION 4: DIGITAL MARKETING
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Digital Marketing
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Marketing That Moves the Needle.
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Actionable acquisition playbooks across paid search, paid social, organic visibility, and conversion analytics.
              </p>
              <div className="pt-1">
                <Link href="/digital-marketing" className="btn-brand">
                  <span>Explore Digital Marketing</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
                <Image
                  src="/images/services/digital-strategy.jpg"
                  alt="Digital marketing strategy and analytics growth workspace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {digitalMarketingTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="group rounded-2xl p-5 card-surface hover:-translate-y-0.5 shadow-card-light dark:shadow-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-rose-50 dark:bg-[#E50914]/15 p-2 text-[#E50914]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-[#E50914] transition-colors">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
                    {topic.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 5: AI & TECHNOLOGY (Dark Box with Background Image)
      ================================================== */}
      <section className="relative py-16 sm:py-20 bg-[#0B0E18] text-white overflow-hidden border-b border-white/10">
        <Image
          src="/images/backgrounds/ai-tech-bg.jpg"
          alt="Abstract AI and technology neural glass background"
          fill
          className="object-cover opacity-65 pointer-events-none"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#090C16]/80 via-[#121628]/70 to-[#24101B]/80 pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 space-y-10">
          <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                AI &amp; Technology
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Stay Ahead of What&apos;s Next.
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-300">
                Curated guides on AI tools, workflow automation, modern engineering, and high-leverage productivity systems.
              </p>
            </div>
            <Link
              href="/ai-technology"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 hover:bg-slate-100 px-6 py-3.5 text-sm font-bold transition-all shrink-0 shadow-lg"
            >
              <span>Explore AI &amp; Technology</span>
              <ArrowRight className="h-4 w-4 text-[#E50914]" />
            </Link>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {aiTechTopics.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-6 hover:border-indigo-400/50 transition-colors">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-rose-400">
                    <span>0{idx + 1}</span>
                    <span className="h-px w-6 bg-indigo-400/60" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm font-normal text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 6: LATEST ARTICLES (Dynamic Filter & Search)
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Latest Articles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Practical Guides &amp; Frameworks.
            </h2>
          </div>

          <Suspense fallback={<div className="text-sm text-slate-500">Loading articles...</div>}>
            <InsightsExplorer articles={articles} limit={6} showViewAll />
          </Suspense>
        </div>
      </section>

      {/* ==================================================
          SECTION 7: OUR SERVICES
      ================================================== */}
      <section className="py-16 sm:py-20 bg-[#F8F9FC] dark:bg-[#0E1017] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                From Strategy to Real Business Growth.
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-400">
                Dedicated execution across paid acquisition, organic search, social media management, and conversion-ready web development.
              </p>
            </div>
            <Link href="/services" className="btn-brand shrink-0">
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {homepageServices.map((service) => {
              const Icon =
                serviceIconMap[service.iconName as keyof typeof serviceIconMap] ||
                Layers;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group rounded-3xl p-7 sm:p-8 card-surface flex flex-col justify-between space-y-6 shadow-card-light dark:shadow-card-dark"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-12 w-12 rounded-2xl bg-rose-50 dark:bg-[#E50914]/15 border border-rose-200 dark:border-[#E50914]/30 text-[#E50914] flex items-center justify-center group-hover:bg-[#E50914] group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-[#E50914] group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-950 dark:text-white group-hover:text-[#E50914] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-slate-100 dark:bg-white/[0.06] px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 8: CASE STUDIES (No Fake Clients / Metrics)
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Case Studies
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Real Strategies. Real Results.
              </h2>
              <p className="text-sm font-normal text-slate-600 dark:text-slate-400">
                Every published case study documents verified business challenges, strategy, execution, campaign performance, measurable results, and key learnings.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E50914] hover:underline"
            >
              View Case Study Standards <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="rounded-2xl p-6 card-surface space-y-4"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                    {cs.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {cs.title}
                  </h3>
                  <p className="text-xs font-normal text-slate-600 dark:text-slate-400">
                    {cs.summary}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-[#F8F9FC] dark:bg-[#13151E] p-8 sm:p-10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-[#E50914]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                    <FileCheck2 className="h-3.5 w-3.5" />
                    Verified Reporting Policy
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                    Only Verified Client Case Studies Are Published Here.
                  </h3>
                  <p className="text-sm font-normal text-slate-600 dark:text-slate-400 max-w-2xl">
                    BeOSMM never publishes placeholder testimonials or fabricated statistics. Unpublished engagements remain hidden until verified performance data and client approval are finalized.
                  </p>
                </div>
                <Link href="/contact" className="btn-brand shrink-0">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                {[
                  "Business Challenge",
                  "Marketing Strategy",
                  "Execution",
                  "Campaign Performance",
                  "Measurable Results",
                  "Key Learnings",
                ].map((stage, i) => (
                  <div
                    key={stage}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#090A0F] p-3.5"
                  >
                    <span className="text-[10px] font-bold text-[#E50914]">
                      0{i + 1}
                    </span>
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                      {stage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================================================
          SECTION 9: FREE TOOLS AND RESOURCES
      ================================================== */}
      <section className="py-16 sm:py-20 bg-[#F8F9FC] dark:bg-[#0E1017] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Free Tools &amp; Resources
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Tools to Work Smarter.
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-400">
                Interactive marketing calculators with clear formulas and benchmarks, paired with downloadable checklists and templates.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/tools" className="btn-brand">
                <Calculator className="h-4 w-4" />
                <span>All Calculators</span>
              </Link>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/20 bg-white dark:bg-[#13151E] px-5 py-3 text-sm font-bold text-slate-900 dark:text-white hover:border-[#E50914] transition-colors"
              >
                <FolderDown className="h-4 w-4 text-[#E50914]" />
                <span>Resource Library</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {calculatorsData.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group rounded-2xl p-6 card-surface flex flex-col justify-between space-y-4 shadow-card-light dark:shadow-none"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                    {tool.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white group-hover:text-[#E50914] transition-colors">
                    {tool.shortTitle}
                  </h3>
                  <p className="text-xs font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E50914]">
                  Open Calculator <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {/* Resource Library Preview Bar */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-card-light dark:shadow-none">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                {resourcesData.length} Downloadable Checklists, Templates &amp; Content Calendars
              </h3>
              <p className="text-xs font-normal text-slate-600 dark:text-slate-400">
                Includes Google Ads Launch Checklist, SEO/AEO/GEO Audit, 30-Day Content Calendar CSV, and UTM Taxonomy Sheet.
              </p>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E50914] hover:underline shrink-0"
            >
              Browse Resource Library <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 10: NEWSLETTER
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-[#F8F9FC] dark:bg-[#13151E] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
                Newsletter
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Stay Ahead of the Digital Curve.
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
                Receive curated frameworks on digital marketing, AI workflows, technology shifts, and career skills—written for practical execution without inbox noise.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm source="homepage_newsletter" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 11: ABOUT BEOSMM (Brand-First + Founder Card)
      ================================================== */}
      <section className="py-16 sm:py-20 bg-[#F8F9FC] dark:bg-[#0E1017] border-b border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              About BeOSMM
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Built for the Digital Generation.
            </h2>
            <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              BeOSMM is an independent digital knowledge platform and marketing consultancy built around one thesis: compounding digital growth requires practical skills, clear economics, and disciplined execution.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-normal text-slate-700 dark:text-slate-300">
              {[
                "Actionable guides over generic fluff",
                "Transparent unit economics & attribution",
                "Free interactive tools & checklists",
                "Strategy-to-execution client partnerships",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link href="/about" className="btn-brand">
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Compact Founder Highlight */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] p-6 sm:p-7 space-y-4 shadow-card-light dark:shadow-card-dark">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-2xl overflow-hidden border border-[#E50914]/30 shrink-0 bg-slate-900">
                  <Image
                    src={siteConfig.founder.image}
                    alt={`${siteConfig.founder.name} — ${siteConfig.founder.role}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                    Behind BeOSMM
                  </span>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    {siteConfig.founder.name}
                  </h3>
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    {siteConfig.founder.role}
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
                {siteConfig.founder.bio}
              </p>
              <Link
                href="/about#founder"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E50914] hover:underline"
              >
                Read Founder Profile <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 12: FINAL CTA
      ================================================== */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#090A0F]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <CtaBanner />
        </div>
      </section>
    </div>
  );
}
