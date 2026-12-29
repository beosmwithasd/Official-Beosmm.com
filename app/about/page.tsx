import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Compass, Layers, TrendingUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "About BeOSMM | Digital Growth Platform & Founder Ashad",
  description:
    "Learn about BeOSMM—an independent digital growth knowledge platform and marketing consultancy founded by Ashad.",
  path: "/about",
});

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.role,
    description: siteConfig.founder.bio,
    url: `${siteConfig.url}/about#founder`,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
    },
    sameAs: [siteConfig.founder.linkedin, siteConfig.founder.github],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-20">
        {/* Platform Mission */}
        <section className="space-y-10">
          <div>
            <Breadcrumbs items={[{ label: "About BeOSMM" }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E50914]/10 border border-[#E50914]/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#E50914]">
                  <Compass className="h-3.5 w-3.5" />
                  About {siteConfig.brandName}
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
                  Built for the Digital Generation.
                </h1>
                <p className="text-base sm:text-lg font-normal text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  BeOSMM is an independent digital knowledge platform and marketing partner guided by a clear mission:{" "}
                  <strong className="font-bold text-slate-950 dark:text-white">
                    {siteConfig.tagline}
                  </strong>
                </p>
              </div>
              <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
                <Image
                  src="/images/services/digital-strategy.jpg"
                  alt="BeOSMM digital growth strategy and analytics platform"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Digital Marketing",
                icon: TrendingUp,
                desc: "Performance media, Google & Meta Ads, SEO, and attribution systems tied to qualified pipeline.",
              },
              {
                title: "AI & Technology",
                icon: Bot,
                desc: "Applied AI workflows, automation blueprints, and modern Next.js web architecture.",
              },
              {
                title: "Tools & Utility",
                icon: Layers,
                desc: "Free marketing calculators and downloadable checklists built for daily execution.",
              },
              {
                title: "Skills & Mindset",
                icon: CheckCircle2,
                desc: "Durable career capabilities and disciplined execution frameworks over short-term hype.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl p-6 card-surface space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Behind BeOSMM: Founder Ashad */}
        <section
          id="founder"
          className="border-t border-neutral-200 dark:border-white/10 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Behind BeOSMM
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#050505] dark:text-white">
              Meet {siteConfig.founder.name}.
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {siteConfig.founder.bio}
            </p>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              BeOSMM was created to bridge the gap between theoretical marketing advice and real-world execution—publishing transparent frameworks and free calculators for learners while helping businesses build measurable acquisition systems.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Google Ads & Paid Search",
                "Meta & LinkedIn Ads",
                "Technical SEO, AEO & GEO",
                "Conversion Web Engineering",
                "AI Workflow Automation",
                "Marketing Analytics",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] px-3 py-1.5 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E50914] hover:underline">
                Read Articles by Ashad <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative aspect-[4/5] w-full max-w-sm rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/15 bg-[#151515] shadow-2xl">
              <Image
                src={siteConfig.founder.image}
                alt={`${siteConfig.founder.name} — ${siteConfig.founder.role}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#050505]/90 backdrop-blur-md border border-white/15 p-4 text-white">
                <p className="font-display text-base font-bold">{siteConfig.founder.name}</p>
                <p className="text-xs text-neutral-300">{siteConfig.founder.role}</p>
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </div>
    </>
  );
}
