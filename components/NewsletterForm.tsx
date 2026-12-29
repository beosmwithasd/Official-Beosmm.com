"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { tracking } from "@/lib/tracking";

interface NewsletterFormProps {
  source?: string;
}

export default function NewsletterForm({ source = "homepage" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback("");

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          source,
          websiteHoneypot: honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        setStatus("error");
        setFeedback(
          data?.error || "Subscription could not be completed. Please try again later."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "You are subscribed to BeOSMM Insights.");
      setEmail("");
      tracking.newsletterSubscription(source);
    } catch {
      setStatus("error");
      setFeedback("Network error while subscribing. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3 max-w-xl">
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Mail className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your work or personal email"
            aria-label="Email address for newsletter"
            disabled={status === "loading"}
            className="w-full rounded-xl border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#050505] pl-10 pr-4 py-3.5 text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E50914]"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-brand shrink-0 disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <span>Subscribe Free</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {status === "success" && (
        <p className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}

      {status === "error" && (
        <p className="flex items-start gap-2 text-xs font-medium text-[#E50914] dark:text-[#FF3030]">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </p>
      )}
    </form>
  );
}
