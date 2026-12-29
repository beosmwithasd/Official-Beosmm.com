"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, Rss } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerNavigation } from "@/config/navigation";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import { tracking } from "@/lib/tracking";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = siteConfig.contact.whatsappUrl;

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/10 bg-[#F8F9FC] dark:bg-[#090A0F] text-slate-600 dark:text-slate-300 overflow-hidden transition-colors">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E50914] to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center" aria-label="BeOSMM Home">
              <div className="relative h-8 w-36 flex items-center">
                <Image
                  src="/images/beosmm-logo-light.png"
                  alt="beosmm"
                  width={180}
                  height={45}
                  className="h-full w-auto object-contain block dark:hidden"
                />
                <Image
                  src="/images/beosmm-logo-dark.png"
                  alt="beosmm"
                  width={180}
                  height={45}
                  className="h-full w-auto object-contain hidden dark:block"
                />
              </div>
            </Link>

            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {siteConfig.tagline}
            </p>
            <p className="text-xs font-normal text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                onClick={() => tracking.emailClick(siteConfig.contact.email, "footer")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] px-3 py-2 text-xs font-normal text-slate-700 dark:text-slate-200 hover:border-[#E50914]/60 hover:text-[#E50914] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E50914]" />
                <span>{siteConfig.contact.email}</span>
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => tracking.whatsappClick("footer")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] px-3 py-2 text-xs font-normal text-slate-700 dark:text-slate-200 hover:border-[#E50914]/60 hover:text-[#E50914] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedinIcon },
                { label: "X", href: siteConfig.socials.x, Icon: TwitterIcon },
                { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
                { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeIcon },
                { label: "GitHub", href: siteConfig.socials.github, Icon: GithubIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`BeOSMM on ${label}`}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] text-slate-600 dark:text-slate-400 hover:text-[#E50914] dark:hover:text-white hover:border-[#E50914]/50 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <Link
                href="/feed.xml"
                aria-label="BeOSMM RSS Feed"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13151E] text-slate-600 dark:text-slate-400 hover:text-[#E50914] dark:hover:text-white hover:border-[#E50914]/50 transition-colors"
              >
                <Rss className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform
            </h3>
            <ul className="space-y-2 text-xs font-normal">
              {footerNavigation.platform.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 dark:text-slate-400 hover:text-[#E50914] dark:hover:text-[#FF3B30] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Topics &amp; Streams
            </h3>
            <ul className="space-y-2 text-xs font-normal">
              {footerNavigation.topics.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 dark:text-slate-400 hover:text-[#E50914] dark:hover:text-[#FF3B30] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Services
            </h3>
            <ul className="space-y-2 text-xs font-normal">
              {footerNavigation.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 dark:text-slate-400 hover:text-[#E50914] dark:hover:text-[#FF3B30] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-normal text-slate-500">
          <p>
            &copy; {currentYear} {siteConfig.brandName} ({siteConfig.domain}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
