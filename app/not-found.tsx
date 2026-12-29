import Link from "next/link";
import { ArrowRight, Calculator, Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-24 px-4 md:px-6 max-w-3xl mx-auto text-center space-y-8">
      <div className="inline-flex items-center rounded-full border border-[#E50914]/30 bg-[#E50914]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E50914]">
        Error 404 — Page Not Found
      </div>

      <h1 className="font-display text-5xl sm:text-7xl font-black tracking-tight text-[#050505] dark:text-white">
        Lost the Signal.
      </h1>

      <p className="text-base text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto leading-relaxed">
        The page you requested could not be found or has moved. Explore our insights, free calculators, or services below.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn-brand">
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 dark:border-white/20 px-5 py-3 text-sm font-semibold text-[#050505] dark:text-white hover:border-[#E50914]"
        >
          <Compass className="h-4 w-4 text-[#E50914]" />
          <span>Explore Insights</span>
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 dark:border-white/20 px-5 py-3 text-sm font-semibold text-[#050505] dark:text-white hover:border-[#E50914]"
        >
          <Calculator className="h-4 w-4 text-[#E50914]" />
          <span>Free Calculators</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
