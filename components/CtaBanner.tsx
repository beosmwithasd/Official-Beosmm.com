"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { tracking } from "@/lib/tracking";

interface CtaBannerProps {
  headline?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function CtaBanner({
  headline = "Ready to Make Your Next Digital Move?",
  description = "Whether you want to generate more leads, improve your digital presence or grow your business, BeOSMM can help you build the right strategy.",
  ctaText = "Get a Free Consultation",
  ctaHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0F121D] border border-slate-200/20 dark:border-white/15 px-6 py-14 sm:px-12 sm:py-16 text-center shadow-2xl">
      <Image
        src="/images/backgrounds/cta-growth-bg.jpg"
        alt="Abstract digital growth light waves background"
        fill
        className="object-cover opacity-70 pointer-events-none"
        sizes="(max-width: 1280px) 100vw, 1280px"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0D16]/80 via-[#151320]/65 to-[#4A0B14]/75 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white">
          Digital Growth Partnership
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          {headline}
        </h2>
        <p className="text-sm sm:text-base font-normal text-slate-200 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="pt-2">
          <Link
            href={ctaHref}
            onClick={() => tracking.consultationClick(ctaText, "cta_banner")}
            className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-950 hover:bg-slate-100 px-7 py-4 text-sm font-bold shadow-xl transition-transform hover:-translate-y-0.5"
          >
            <span>{ctaText}</span>
            <ArrowRight className="h-4 w-4 text-[#E50914]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
