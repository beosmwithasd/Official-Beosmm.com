"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";

interface SocialShareButtonsProps {
  url: string;
  title: string;
}

export default function SocialShareButtons({ url, title }: SocialShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mr-1">
        <Share2 className="h-3.5 w-3.5 text-[#E50914]" />
        Share
      </span>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#E50914] transition-colors"
      >
        <LinkedinIcon className="h-3.5 w-3.5" />
        <span>LinkedIn</span>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#E50914] transition-colors"
      >
        <TwitterIcon className="h-3.5 w-3.5" />
        <span>X</span>
      </a>

      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:border-[#E50914] transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-500" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
