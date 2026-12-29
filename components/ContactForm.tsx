"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { tracking } from "@/lib/tracking";

interface ContactFormProps {
  initialService?: string;
}

const serviceOptions = [
  "Performance Marketing",
  "Google Ads",
  "Meta Ads",
  "LinkedIn Ads",
  "SEO & Organic Growth",
  "Social Media Management",
  "Website Development",
  "Growth Strategy Consultation",
];

const budgetOptions = [
  "Under $1,000 / month",
  "$1,000 – $2,500 / month",
  "$2,500 – $5,000 / month",
  "$5,000+ / month",
  "One-Time Website / Project",
];

export default function ContactForm({ initialService = "" }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [serviceRequired, setServiceRequired] = useState(
    serviceOptions.includes(initialService) ? initialService : serviceOptions[0]
  );
  const [estimatedBudget, setEstimatedBudget] = useState(budgetOptions[1]);
  const [projectDescription, setProjectDescription] = useState("");
  const [companyFax, setCompanyFax] = useState("");
  const [formRenderedAt, setFormRenderedAt] = useState<number>(0);

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setFormRenderedAt(Date.now());
  }, []);

  useEffect(() => {
    const paramService = searchParams.get("service");
    if (paramService && serviceOptions.includes(paramService)) {
      setServiceRequired(paramService);
    }
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (fullName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (projectDescription.trim().length < 15) {
      setStatus("error");
      setFeedback("Please describe your project or goals (at least 15 characters).");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          websiteUrl,
          serviceRequired,
          estimatedBudget,
          projectDescription,
          companyFax,
          formRenderedAt,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Your inquiry could not be delivered right now. Please email us directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Your inquiry has been received.");
      tracking.leadFormSubmission({
        service: serviceRequired,
        budget: estimatedBudget,
      });

      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setWebsiteUrl("");
      setProjectDescription("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending inquiry. Please try again or email us directly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] p-6 sm:p-8 lg:p-10 space-y-5 shadow-card-light dark:shadow-card-dark"
    >
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="companyFax"
        tabIndex={-1}
        autoComplete="off"
        value={companyFax}
        onChange={(e) => setCompanyFax(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="space-y-1 pb-2 border-b border-neutral-200 dark:border-white/10">
        <h2 className="font-display text-2xl font-bold text-[#050505] dark:text-white">
          Project &amp; Growth Inquiry
        </h2>
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Share your goals, target channels, and timeline so we can prepare a focused response.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Full Name <span className="text-[#E50914]">*</span>
          </span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Email Address <span className="text-[#E50914]">*</span>
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Phone Number
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Company Name
          </span>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or brand name"
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>

        <label className="block space-y-1.5 sm:col-span-2">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Website URL
          </span>
          <input
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://yourcompany.com"
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Service Required <span className="text-[#E50914]">*</span>
          </span>
          <select
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Estimated Budget <span className="text-[#E50914]">*</span>
          </span>
          <select
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          >
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5 sm:col-span-2">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Project Description <span className="text-[#E50914]">*</span>
          </span>
          <textarea
            rows={5}
            required
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Tell us about your current acquisition channels, bottlenecks, target audience, and timeline..."
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#050505] px-4 py-3 text-sm text-[#050505] dark:text-white focus:outline-none focus:border-[#E50914]"
          />
        </label>
      </div>

      {status === "success" && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-[#E50914]/40 bg-[#E50914]/10 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#E50914] dark:text-[#FF3030]">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <ShieldCheck className="h-4 w-4 text-[#E50914]" />
          Protected by spam filtering &amp; encrypted transport
        </span>

        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-brand disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
