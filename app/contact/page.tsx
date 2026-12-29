import { Suspense } from "react";
import Image from "next/image";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";

export const metadata = buildPageMetadata({
  title: "Contact BeOSMM | Book a Growth Strategy Consultation",
  description:
    "Connect with BeOSMM to discuss Performance Marketing, Google Ads, Meta Ads, LinkedIn Ads, SEO, Social Media Management, or Website Development.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = siteConfig.contact.whatsappUrl;

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            Work With BeOSMM
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            Start a Digital Growth Conversation.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Whether you need high-intent paid acquisition, stronger organic search visibility, or a conversion-ready website, tell us what you are building.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="text-sm text-slate-500">Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-neutral-200 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#151515] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
              Direct Channels
            </h2>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] p-4 hover:border-[#E50914] transition-colors"
              >
                <div className="rounded-xl bg-[#E50914]/10 p-2.5 text-[#E50914]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-[#050505] dark:text-white">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] p-4 hover:border-[#E50914] transition-colors"
                >
                  <div className="rounded-xl bg-[#E50914]/10 p-2.5 text-[#E50914]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-[#050505] dark:text-white">
                      Message on WhatsApp
                    </span>
                  </div>
                </a>
              )}
            </div>

            <div className="pt-2 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 block">
                Official Channels
              </span>
              <div className="flex flex-wrap gap-2">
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
                    aria-label={label}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#E50914] hover:text-[#E50914] transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#0F121D] text-white p-6 sm:p-8 space-y-3">
            <Image
              src="/images/backgrounds/cta-growth-bg.jpg"
              alt=""
              fill
              className="object-cover opacity-55 pointer-events-none"
              sizes="450px"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B0D16]/75 to-[#4A0B14]/75 pointer-events-none" />
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-200">
                <ShieldCheck className="h-4 w-4 text-[#FF3030]" />
                <span>What Happens Next</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-200 leading-relaxed">
                <li>1. We review your website, market context, and growth objectives.</li>
                <li>2. We respond with an honest assessment of opportunities and priorities.</li>
                <li>3. If aligned, we schedule a focused strategy call to outline next steps.</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
