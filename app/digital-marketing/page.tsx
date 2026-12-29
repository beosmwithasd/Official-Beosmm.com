import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, Briefcase, Globe, LineChart, Search, Share2, Target, Zap } from "lucide-react";
import { getArticlesByCategory } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Digital Marketing Hub | Google Ads, Meta Ads, LinkedIn & SEO",
  description:
    "Explore BeOSMM's digital marketing insights covering Google Ads, Meta Ads, LinkedIn Ads, SEO, social media marketing, lead generation, and marketing analytics.",
  path: "/digital-marketing",
});

const disciplines = [
  { title: "Google Ads", href: "/services/google-ads", icon: Search, desc: "High-intent commercial search capture and negative keyword architecture." },
  { title: "Meta Ads", href: "/services/meta-ads", icon: Target, desc: "Creative-led paid social acquisition and Conversions API tracking." },
  { title: "LinkedIn Ads", href: "/services/linkedin-ads", icon: Briefcase, desc: "B2B account and role targeting built for qualified pipeline." },
  { title: "SEO & Organic Growth", href: "/services/seo", icon: Globe, desc: "Technical SEO, AEO, GEO, and compounding search authority." },
  { title: "Social Media Marketing", href: "/services/social-media-management", icon: Share2, desc: "Brand positioning, content calendars, and audience growth." },
  { title: "Performance Marketing", href: "/services/performance-marketing", icon: BarChart3, desc: "Full-funnel paid acquisition governed by unit economics." },
  { title: "Lead Generation", href: "/services/performance-marketing", icon: Zap, desc: "Offer clarity, high-converting forms, and lead qualification." },
  { title: "Marketing Analytics", href: "/tools", icon: LineChart, desc: "ROAS, ROI, CPL, CPC, CTR, and Conversion Rate calculators." },
];

export default function DigitalMarketingPage() {
  const articles = getArticlesByCategory("Digital Marketing");

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Digital Marketing" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Category Hub
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
              Marketing That Moves the Needle.
            </h1>
            <p className="text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              Practical playbooks and execution services across paid search, paid social, technical SEO, lead generation, and marketing analytics.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
            <Image
              src="/images/services/digital-strategy.jpg"
              alt="Digital marketing strategy and analytics workspace"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {disciplines.map((d) => {
          const Icon = d.icon;
          return (
            <Link key={d.title} href={d.href} className="group rounded-2xl p-6 card-surface space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                {d.title}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {d.desc}
              </p>
            </Link>
          );
        })}
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
            Digital Marketing Insights
          </h2>
          <Link href="/insights" className="inline-flex items-center gap-1 text-sm font-semibold text-[#E50914] hover:underline">
            All Insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Need Help Scaling Paid Media or Organic Search?"
        description="Explore BeOSMM's performance marketing and SEO services or book a strategy consultation."
        ctaText="Explore Marketing Services"
        ctaHref="/services"
      />
    </div>
  );
}
