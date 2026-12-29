import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Flame, ShieldCheck, Target } from "lucide-react";
import { getArticlesByCategory } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Personal Growth & Mindset | Execution Systems — BeOSMM",
  description:
    "Mindset frameworks, execution habits, and clarity systems built for modern digital operators and founders.",
  path: "/growth",
});

const principles = [
  {
    title: "Systems Over Intensity",
    icon: Compass,
    desc: "Sustainable weekly creation and review loops outperform sporadic sprints.",
  },
  {
    title: "Signal Over Noise",
    icon: ShieldCheck,
    desc: "Filter out short-term hype and invest attention in compounding principles.",
  },
  {
    title: "Measurable Output",
    icon: Target,
    desc: "Track shipped work, experiments launched, and skills practiced every week.",
  },
  {
    title: "Long-Term Mindset",
    icon: Flame,
    desc: "Combine skills, income discipline, and deliberate focus over multi-year horizons.",
  },
];

export default function GrowthPage() {
  const articles = getArticlesByCategory("Personal Growth");

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Personal Growth" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Mindset &amp; Systems
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
              Digital Growth Starts With Discipline.
            </h1>
            <p className="text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              Grounded frameworks on focus, execution habits, decision quality, and building momentum in the digital world.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
            <Image
              src="/images/articles/systems-growth.jpg"
              alt="Minimalist structured planner and tools for sustainable growth"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl p-6 card-surface space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                {item.title}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
            Personal Growth Articles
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

      <CtaBanner />
    </div>
  );
}
