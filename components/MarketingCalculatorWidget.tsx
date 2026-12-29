"use client";

import { useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";
import type { CalculatorDefinition } from "@/config/calculators";

interface Props {
  slug: CalculatorDefinition["slug"];
}

function safeNum(val: string): number {
  const n = parseFloat(val);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export default function MarketingCalculatorWidget({ slug }: Props) {
  // Shared numeric state inputs keyed cleanly
  const [adSpend, setAdSpend] = useState("2500");
  const [revenue, setRevenue] = useState("10000");
  const [marginPct, setMarginPct] = useState("50");

  const [totalCost, setTotalCost] = useState("6000");
  const [roiRevenue, setRoiRevenue] = useState("21000");

  const [leads, setLeads] = useState("60");
  const [closeRatePct, setCloseRatePct] = useState("20");

  const [clicks, setClicks] = useState("800");
  const [impressions, setImpressions] = useState("25000");

  const [visitors, setVisitors] = useState("4000");
  const [conversions, setConversions] = useState("140");
  const [orderValue, setOrderValue] = useState("250");

  const resetDefaults = () => {
    setAdSpend("2500");
    setRevenue("10000");
    setMarginPct("50");
    setTotalCost("6000");
    setRoiRevenue("21000");
    setLeads("60");
    setCloseRatePct("20");
    setClicks("800");
    setImpressions("25000");
    setVisitors("4000");
    setConversions("140");
    setOrderValue("250");
  };

  const renderCalculator = () => {
    switch (slug) {
      case "roas-calculator": {
        const spend = safeNum(adSpend);
        const rev = safeNum(revenue);
        const margin = Math.min(100, safeNum(marginPct));
        const roasMultiple = spend > 0 ? rev / spend : 0;
        const roasPct = roasMultiple * 100;
        const breakEvenRoas = margin > 0 ? 100 / margin : 0;
        const grossProfitBeforeAds = rev * (margin / 100);
        const netProfit = grossProfitBeforeAds - spend;
        const profitable = spend > 0 && margin > 0 && roasMultiple >= breakEvenRoas;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Ad Spend ($)" value={adSpend} onChange={setAdSpend} />
              <Field label="Attributed Revenue ($)" value={revenue} onChange={setRevenue} />
              <Field label="Gross Profit Margin (%)" value={marginPct} onChange={setMarginPct} max={100} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Calculated Output
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    profitable
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-[#E50914]/20 text-[#FF3030] border border-[#E50914]/30"
                  }`}
                >
                  {profitable ? "Above Break-Even" : "Below Break-Even"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="ROAS Multiple" value={`${roasMultiple.toFixed(2)}x`} highlight />
                <MetricBox label="ROAS Percentage" value={`${roasPct.toFixed(0)}%`} />
                <MetricBox label="Break-Even ROAS" value={breakEvenRoas > 0 ? `${breakEvenRoas.toFixed(2)}x` : "N/A"} />
                <MetricBox
                  label="Net Profit After Ads"
                  value={`$${netProfit.toLocaleString("en-US", { maximumFractionDigits: 2 })}`}
                />
              </div>
            </div>
          </div>
        );
      }

      case "roi-calculator": {
        const cost = safeNum(totalCost);
        const rev = safeNum(roiRevenue);
        const netGain = rev - cost;
        const roiPct = cost > 0 ? (netGain / cost) * 100 : 0;
        const multiple = cost > 0 ? rev / cost : 0;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Total Campaign Investment ($)" value={totalCost} onChange={setTotalCost} />
              <Field label="Attributed Revenue ($)" value={roiRevenue} onChange={setRoiRevenue} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                Calculated Output
              </span>
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Marketing ROI" value={`${roiPct.toFixed(1)}%`} highlight />
                <MetricBox
                  label="Net Return"
                  value={`$${netGain.toLocaleString("en-US", { maximumFractionDigits: 2 })}`}
                />
                <MetricBox label="Return Multiple" value={`${multiple.toFixed(2)}x`} />
                <MetricBox
                  label="Status"
                  value={netGain > 0 ? "Positive ROI" : netGain === 0 ? "Break-Even" : "Negative ROI"}
                />
              </div>
            </div>
          </div>
        );
      }

      case "cpl-calculator": {
        const spend = safeNum(adSpend);
        const leadCount = safeNum(leads);
        const closePct = Math.min(100, safeNum(closeRatePct));
        const cpl = leadCount > 0 ? spend / leadCount : 0;
        const estimatedCustomers = leadCount * (closePct / 100);
        const impliedCac = estimatedCustomers > 0 ? spend / estimatedCustomers : 0;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Total Ad Spend ($)" value={adSpend} onChange={setAdSpend} />
              <Field label="Qualified Leads Generated" value={leads} onChange={setLeads} />
              <Field label="Sales Close Rate (%)" value={closeRatePct} onChange={setCloseRatePct} max={100} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                Calculated Output
              </span>
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Cost Per Lead (CPL)" value={`$${cpl.toFixed(2)}`} highlight />
                <MetricBox
                  label="Implied CAC"
                  value={impliedCac > 0 ? `$${impliedCac.toFixed(2)}` : "N/A"}
                />
                <MetricBox label="Projected Customers" value={estimatedCustomers.toFixed(1)} />
                <MetricBox label="Leads per $1,000" value={spend > 0 ? ((leadCount / spend) * 1000).toFixed(1) : "0"} />
              </div>
            </div>
          </div>
        );
      }

      case "cpc-calculator": {
        const spend = safeNum(adSpend);
        const clickCount = safeNum(clicks);
        const impCount = safeNum(impressions);
        const cpc = clickCount > 0 ? spend / clickCount : 0;
        const cpm = impCount > 0 ? (spend / impCount) * 1000 : 0;
        const ctr = impCount > 0 ? (clickCount / impCount) * 100 : 0;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Total Ad Spend ($)" value={adSpend} onChange={setAdSpend} />
              <Field label="Total Clicks" value={clicks} onChange={setClicks} />
              <Field label="Total Impressions (optional for CPM/CTR)" value={impressions} onChange={setImpressions} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                Calculated Output
              </span>
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Cost Per Click (CPC)" value={`$${cpc.toFixed(2)}`} highlight />
                <MetricBox label="Effective CPM" value={`$${cpm.toFixed(2)}`} />
                <MetricBox label="Click-Through Rate" value={`${ctr.toFixed(2)}%`} />
                <MetricBox label="Clicks per $100" value={cpc > 0 ? (100 / cpc).toFixed(0) : "0"} />
              </div>
            </div>
          </div>
        );
      }

      case "ctr-calculator": {
        const clickCount = safeNum(clicks);
        const impCount = safeNum(impressions);
        const ctr = impCount > 0 ? (clickCount / impCount) * 100 : 0;
        const clicksAtPlus1Pct = impCount * ((ctr + 1) / 100);
        const incrementalClicks = Math.max(0, clicksAtPlus1Pct - clickCount);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Total Impressions" value={impressions} onChange={setImpressions} />
              <Field label="Total Clicks" value={clicks} onChange={setClicks} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                Calculated Output
              </span>
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Click-Through Rate (CTR)" value={`${ctr.toFixed(2)}%`} highlight />
                <MetricBox
                  label="Impressions per Click"
                  value={clickCount > 0 ? (impCount / clickCount).toFixed(1) : "N/A"}
                />
                <MetricBox
                  label="+1% CTR Uplift"
                  value={`+${Math.round(incrementalClicks).toLocaleString("en-US")} clicks`}
                />
                <MetricBox
                  label="Total if +1% CTR"
                  value={Math.round(clicksAtPlus1Pct).toLocaleString("en-US")}
                />
              </div>
            </div>
          </div>
        );
      }

      case "conversion-rate-calculator": {
        const vis = safeNum(visitors);
        const conv = safeNum(conversions);
        const aov = safeNum(orderValue);
        const cvr = vis > 0 ? (conv / vis) * 100 : 0;
        const visitorsPerConv = conv > 0 ? vis / conv : 0;
        const totalRevenue = conv * aov;
        const revenuePerVisitor = vis > 0 ? totalRevenue / vis : 0;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Field label="Total Visitors / Sessions" value={visitors} onChange={setVisitors} />
              <Field label="Total Conversions" value={conversions} onChange={setConversions} />
              <Field label="Average Conversion Value ($)" value={orderValue} onChange={setOrderValue} />
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#050505] text-white border border-white/10 p-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block">
                Calculated Output
              </span>
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Conversion Rate (CVR)" value={`${cvr.toFixed(2)}%`} highlight />
                <MetricBox
                  label="Visitors / Conversion"
                  value={visitorsPerConv > 0 ? visitorsPerConv.toFixed(1) : "N/A"}
                />
                <MetricBox label="Revenue Per Visitor" value={`$${revenuePerVisitor.toFixed(2)}`} />
                <MetricBox
                  label="Total Value"
                  value={`$${totalRevenue.toLocaleString("en-US", { maximumFractionDigits: 2 })}`}
                />
              </div>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-3xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] p-6 sm:p-8 space-y-6 shadow-card-light dark:shadow-card-dark">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-[#E50914]/10 p-2 text-[#E50914]">
            <Calculator className="h-5 w-5" />
          </div>
          <span className="font-display text-base font-bold text-[#050505] dark:text-white">
            Interactive Calculator
          </span>
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:border-[#E50914] hover:text-[#E50914] transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {renderCalculator()}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  max?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
        {label}
      </span>
      <input
        type="number"
        min={0}
        max={max}
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 font-mono text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
      />
    </label>
  );
}

function MetricBox({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight
          ? "border-[#E50914]/60 bg-[#E50914]/15"
          : "border-white/10 bg-[#151515]"
      }`}
    >
      <span className="text-[11px] text-neutral-400 block">{label}</span>
      <span
        className={`mt-1 block text-xl sm:text-2xl font-bold ${
          highlight ? "text-[#FF3B30]" : "text-white"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
