"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Cpu, Layers, TrendingUp } from "lucide-react";

const pillars = [
  {
    id: "acquisition",
    label: "Search & Paid Media",
    detail: "Google, Meta & LinkedIn intent capture",
    icon: TrendingUp,
    accent: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15",
  },
  {
    id: "ai",
    label: "AI & Automation",
    detail: "Workflow intelligence & smart systems",
    icon: Bot,
    accent: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15",
  },
  {
    id: "engineering",
    label: "Conversion Web UX",
    detail: "Fast Next.js architecture & CRO",
    icon: Cpu,
    accent: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/15",
  },
  {
    id: "compounding",
    label: "Compounding Assets",
    detail: "SEO, calculators & knowledge hubs",
    icon: Layers,
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/15",
  },
];

export default function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-[#13151E]/90 backdrop-blur-xl p-6 sm:p-8 shadow-card-light dark:shadow-2xl overflow-hidden">
      {/* Subtle Multi-Tone Ambient Highlights */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-rose-500/10 dark:bg-[#E50914]/20 blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-[90px] pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex items-center justify-between pb-5 border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E50914] animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
            BeOSMM Growth System
          </span>
        </div>
        <span className="rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-1 text-[10px] font-bold text-slate-600 dark:text-slate-300">
          STRATEGY • AI • ROI
        </span>
      </div>

      {/* Abstract SVG Growth Matrix */}
      <div className="relative z-10 my-6 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-[#090A0F]/90 p-5 overflow-hidden">
        <svg
          viewBox="0 0 460 190"
          className="w-full h-auto"
          role="img"
          aria-label="Abstract digital growth and AI node architecture graphic"
        >
          <defs>
            <linearGradient id="heroCurve" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#E50914" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E50914" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle Grid */}
          <g stroke="currentColor" className="text-slate-300/60 dark:text-white/10" strokeWidth="1">
            <line x1="0" y1="45" x2="460" y2="45" />
            <line x1="0" y1="95" x2="460" y2="95" />
            <line x1="0" y1="145" x2="460" y2="145" />
            <line x1="115" y1="0" x2="115" y2="190" />
            <line x1="230" y1="0" x2="230" y2="190" />
            <line x1="345" y1="0" x2="345" y2="190" />
          </g>

          {/* Area Fill */}
          <path
            d="M24 156 C92 148, 128 118, 176 112 C226 106, 260 66, 314 58 C365 50, 400 32, 436 22 L436 176 L24 176 Z"
            fill="url(#heroArea)"
          />

          {/* Trajectory Curve */}
          <motion.path
            d="M24 156 C92 148, 128 118, 176 112 C226 106, 260 66, 314 58 C365 50, 400 32, 436 22"
            fill="none"
            stroke="url(#heroCurve)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />

          {/* Signal Nodes */}
          {[
            { x: 24, y: 156 },
            { x: 176, y: 112 },
            { x: 314, y: 58 },
            { x: 436, y: 22 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={activeIndex === idx ? 12 : 7}
                fill="#E50914"
                fillOpacity="0.2"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={activeIndex === idx ? 5.5 : 4}
                fill={activeIndex === idx ? "#E50914" : "#0F172A"}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>

        <div className="mt-3 flex items-center justify-between text-[11px] font-bold tracking-wide text-slate-600 dark:text-slate-400">
          <span>CONTENT</span>
          <span className="text-[#E50914]">→</span>
          <span>TRAFFIC</span>
          <span className="text-[#E50914]">→</span>
          <span>TRUST</span>
          <span className="text-[#E50914]">→</span>
          <span className="text-slate-900 dark:text-white">REVENUE</span>
        </div>
      </div>

      {/* Interactive 2x2 Bento Pillar Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isSelected = activeIndex === idx;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left rounded-2xl border p-3.5 transition-all ${
                isSelected
                  ? "border-[#E50914] bg-red-50/60 dark:bg-[#E50914]/15 shadow-sm"
                  : "border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] hover:border-slate-300 dark:hover:border-white/25"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`rounded-lg p-1.5 ${pillar.accent}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {pillar.label}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] font-normal text-slate-600 dark:text-slate-400 leading-snug">
                {pillar.detail}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
