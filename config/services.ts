export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: string;
  title: string;
  shortTitle: string;
  pillar: "Performance Marketing" | "Organic Marketing" | "Social Media Management" | "Website Development";
  tagline: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  heroBadge: string;
  benefits: { title: string; description: string }[];
  deliverables: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  relatedArticleSlugs: string[];
  relatedToolSlugs: string[];
  ctaText: string;
}

export const homepageServices = [
  {
    title: "Performance Marketing",
    description:
      "Google Ads, Meta Ads, LinkedIn Ads, lead generation, conversion tracking and campaign optimization.",
    href: "/services/performance-marketing",
    highlights: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Conversion Tracking"],
    iconName: "BarChart3",
  },
  {
    title: "Organic Marketing",
    description:
      "SEO, content marketing, organic visibility and audience growth.",
    href: "/services/seo",
    highlights: ["Technical SEO", "Content Strategy", "AEO & GEO", "Search Authority"],
    iconName: "Search",
  },
  {
    title: "Social Media Management",
    description:
      "Content creation, social media strategy, account management and audience engagement.",
    href: "/services/social-media-management",
    highlights: ["Content Creation", "Social Strategy", "Account Management", "Audience Growth"],
    iconName: "Share2",
  },
  {
    title: "Website Development",
    description:
      "Business websites, landing pages, responsive websites and conversion-focused digital experiences.",
    href: "/services/website-development",
    highlights: ["Business Websites", "Landing Pages", "Next.js Speed", "Conversion UX"],
    iconName: "Layout",
  },
] as const;

export const servicesData: ServiceDefinition[] = [
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    shortTitle: "Performance Marketing",
    pillar: "Performance Marketing",
    tagline: "Full-funnel paid acquisition engineered around unit economics, clean attribution, and qualified pipeline.",
    description:
      "Google Ads, Meta Ads, LinkedIn Ads, lead generation, conversion tracking and continuous campaign optimization built for measurable business growth.",
    seoTitle: "Performance Marketing Services | Google, Meta & LinkedIn Ads — BeOSMM",
    metaDescription:
      "Scale qualified leads and revenue with BeOSMM Performance Marketing. Full-funnel Google Ads, Meta Ads, LinkedIn Ads, conversion tracking, and ROI optimization.",
    heroBadge: "PAID ACQUISITION & ATTRIBUTION",
    benefits: [
      {
        title: "Attribution-First Setup",
        description:
          "Every campaign begins with verified GA4, server-side conversion tracking, and CRM lead quality feedback before ad spend scales.",
      },
      {
        title: "Cross-Channel Alignment",
        description:
          "Capture active bottom-of-funnel search demand on Google while building retargeting and demand generation across Meta and LinkedIn.",
      },
      {
        title: "Unit Economics Governance",
        description:
          "Campaign budgets are allocated around target CPL, break-even ROAS, and customer acquisition payback rather than vanity impressions.",
      },
      {
        title: "Rapid Creative & Bid Iteration",
        description:
          "Structured weekly experiments across ad copy, audience segments, landing page offers, and bidding rules.",
      },
    ],
    deliverables: [
      "Full ad account audit and wasted-spend elimination",
      "Cross-channel paid media architecture (Google, Meta, LinkedIn)",
      "GA4, Google Tag Manager, and server-side conversion setup",
      "Custom landing page recommendations and CRO tracking",
      "Negative keyword & placement governance frameworks",
      "Bi-weekly performance reporting tied to qualified pipeline",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Unit Economics Mapping",
        description:
          "Review historical account data, margins, target CPA/CPL, and conversion tracking integrity.",
      },
      {
        step: "02",
        title: "Tracking & Funnel Foundation",
        description:
          "Configure clean conversion events, UTM standards, and dedicated high-intent landing pages.",
      },
      {
        step: "03",
        title: "Campaign Launch & Intent Segmentation",
        description:
          "Deploy tightly themed campaigns separating high-intent capture from broader prospecting.",
      },
      {
        step: "04",
        title: "Optimization & Controlled Scaling",
        description:
          "Prune non-converting spend, rotate fresh creatives, and expand winning ad sets profitably.",
      },
    ],
    faqs: [
      {
        question: "Which ad platforms are included in Performance Marketing?",
        answer:
          "Depending on your business model and buyer journey, we manage Google Search & Performance Max, Meta Ads (Facebook & Instagram), and LinkedIn Ads for B2B decision-makers.",
      },
      {
        question: "How do you measure success beyond clicks and impressions?",
        answer:
          "We align tracking with qualified leads, booked consultations, and revenue outcomes—connecting ad platform events to your CRM or inquiry pipeline.",
      },
      {
        question: "Do I need a dedicated landing page before running ads?",
        answer:
          "While existing pages can work if structured well, dedicated offer-specific landing pages typically improve conversion rates and lower effective CPL.",
      },
    ],
    relatedArticleSlugs: [
      "google-ads-intent-matching-framework",
      "marketing-analytics-attribution-blueprint",
    ],
    relatedToolSlugs: ["roas-calculator", "cpl-calculator", "roi-calculator"],
    ctaText: "Request a Performance Audit",
  },
  {
    slug: "google-ads",
    title: "Google Ads Management",
    shortTitle: "Google Ads",
    pillar: "Performance Marketing",
    tagline: "Capture high-intent buyers at the exact moment they search for your solution.",
    description:
      "Strategic Google Search, Shopping, and Performance Max management built with strict keyword intent control, negative keyword hygiene, and verified conversion tracking.",
    seoTitle: "Google Ads Management & Search Strategy Services — BeOSMM",
    metaDescription:
      "Eliminate wasted ad spend and capture commercial search intent with BeOSMM Google Ads management, conversion tracking, and landing page optimization.",
    heroBadge: "HIGH-INTENT SEARCH CAPTURE",
    benefits: [
      {
        title: "Intent-Tiered Campaign Structure",
        description:
          "Separate transactional, comparison, and informational keywords so your highest-intent terms never starve for budget.",
      },
      {
        title: "Aggressive Negative Keyword Control",
        description:
          "Continuous search term auditing stops broad-match drift and protects your budget from irrelevant clicks.",
      },
      {
        title: "Enhanced Conversion Tracking",
        description:
          "Feed clean, deduplicated primary conversion signals into Smart Bidding so Google optimizes for real buyers.",
      },
      {
        title: "Message-Matched Ad Copy",
        description:
          "Responsive search ads crafted for high Quality Score, stronger CTR, and lower cost-per-click.",
      },
    ],
    deliverables: [
      "Commercial keyword research & search intent clustering",
      "Campaign architecture build or restructuring",
      "Comprehensive negative keyword lists & ongoing pruning",
      "Google Tag Manager & Enhanced Conversions setup",
      "Ad copy testing and extension optimization",
      "Monthly search term & CPL performance reviews",
    ],
    process: [
      {
        step: "01",
        title: "Search Demand & Competitor Audit",
        description:
          "Identify profitable commercial keywords, CPC benchmarks, and gaps in existing campaigns.",
      },
      {
        step: "02",
        title: "Conversion Signal Verification",
        description:
          "Ensure form submissions, calls, and key micro-actions track accurately without double counting.",
      },
      {
        step: "03",
        title: "Structured Campaign Rollout",
        description:
          "Launch focused ad groups paired with relevant landing pages and tightly scoped match types.",
      },
      {
        step: "04",
        title: "Weekly Search Term & Bid Tuning",
        description:
          "Refine bids, exclude poor-fit queries, and scale high-converting keyword clusters.",
      },
    ],
    faqs: [
      {
        question: "Why do most Google Ads accounts waste budget?",
        answer:
          "The most common causes are unconstrained broad match keywords, missing negative keyword lists, auto-applied recommendations, and optimizing for low-value clicks instead of qualified conversions.",
      },
      {
        question: "How long does it take to see stable results from Google Ads?",
        answer:
          "Search campaigns can generate initial traffic immediately, while clean conversion data and bid calibration typically stabilize over the first 4 to 8 weeks.",
      },
    ],
    relatedArticleSlugs: [
      "google-ads-intent-matching-framework",
      "marketing-analytics-attribution-blueprint",
    ],
    relatedToolSlugs: ["cpc-calculator", "roas-calculator", "cpl-calculator"],
    ctaText: "Book a Google Ads Strategy Call",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads Management",
    shortTitle: "Meta Ads",
    pillar: "Performance Marketing",
    tagline: "Turn attention into qualified demand across Facebook and Instagram through creative testing and funnel precision.",
    description:
      "Full-funnel Meta Ads strategy combining scroll-stopping creative angles, audience testing, Pixel + Conversions API tracking, and retargeting sequences.",
    seoTitle: "Meta Ads Services | Facebook & Instagram Performance Marketing — BeOSMM",
    metaDescription:
      "Scale customer acquisition with BeOSMM Meta Ads management. Structured creative testing, Conversions API setup, and retargeting funnels.",
    heroBadge: "SOCIAL DEMAND GENERATION",
    benefits: [
      {
        title: "Creative-Led Performance",
        description:
          "Systematic testing of hooks, formats, and messaging angles because creative quality drives Meta auction efficiency.",
      },
      {
        title: "Pixel & Conversions API Integrity",
        description:
          "Resilient browser + server event matching to maintain accurate attribution across iOS and privacy changes.",
      },
      {
        title: "Full-Funnel Retargeting",
        description:
          "Re-engage high-intent site visitors and video viewers with proof-driven offers without ad fatigue.",
      },
      {
        title: "Lead Quality Filtering",
        description:
          "Use landing page funnels and qualifying questions to prevent low-intent instant lead spam.",
      },
    ],
    deliverables: [
      "Meta Pixel & Conversions API (CAPI) audit and setup",
      "Creative testing matrix (static, carousel, short-form concepts)",
      "Prospecting and warm retargeting campaign architecture",
      "Audience exclusion and frequency cap governance",
      "Landing page & offer alignment recommendations",
      "ROAS, CPL, and creative fatigue reporting",
    ],
    process: [
      {
        step: "01",
        title: "Offer & Creative Angle Audit",
        description:
          "Evaluate your value proposition, buyer objections, and historical ad creative performance.",
      },
      {
        step: "02",
        title: "Event Tracking & CAPI Alignment",
        description:
          "Verify Pixel events, domain verification, and server-side deduplication.",
      },
      {
        step: "03",
        title: "Structured Creative Testing",
        description:
          "Launch controlled tests isolating hooks, primary text, and visual formats.",
      },
      {
        step: "04",
        title: "Scale Winning Combinations",
        description:
          "Consolidate top-performing creatives into scaling campaigns while refreshing fatigued assets.",
      },
    ],
    faqs: [
      {
        question: "Should we use Meta Instant Forms or send traffic to a website?",
        answer:
          "Instant forms lower friction and cost per lead, while landing pages improve lead intent and qualification. We test both or add conditional qualifying questions based on your sales workflow.",
      },
      {
        question: "How often should Meta ad creatives be refreshed?",
        answer:
          "Depending on spend and audience size, introducing fresh creative variations every 2 to 4 weeks helps prevent frequency spikes and rising CPAs.",
      },
    ],
    relatedArticleSlugs: [
      "marketing-analytics-attribution-blueprint",
      "ai-workflows-for-digital-marketers",
    ],
    relatedToolSlugs: ["roas-calculator", "ctr-calculator", "conversion-rate-calculator"],
    ctaText: "Scale Your Meta Ads",
  },
  {
    slug: "linkedin-ads",
    title: "LinkedIn Ads Management",
    shortTitle: "LinkedIn Ads",
    pillar: "Performance Marketing",
    tagline: "Reach verified B2B decision-makers by job title, company size, and industry.",
    description:
      "Precision B2B LinkedIn advertising designed for high-ticket services, SaaS, and enterprise lead generation with tight audience filtering and pipeline attribution.",
    seoTitle: "LinkedIn Ads Management for B2B Lead Generation — BeOSMM",
    metaDescription:
      "Generate qualified B2B pipeline with BeOSMM LinkedIn Ads management. Role-based targeting, thought-leader ads, lead gen forms, and ABM campaigns.",
    heroBadge: "B2B ACCOUNT-BASED TARGETING",
    benefits: [
      {
        title: "Granular Decision-Maker Targeting",
        description:
          "Target exact buyer personas by seniority, job function, company headcount, and target account lists.",
      },
      {
        title: "High-Trust Ad Formats",
        description:
          "Deploy single-image, document ads, and thought-leader ads built to educate technical and executive buyers.",
      },
      {
        title: "Budget Protection",
        description:
          "Disable Audience Network expansion and broad defaults that dilute LinkedIn's premium B2B targeting.",
      },
      {
        title: "Pipeline-Focused Measurement",
        description:
          "Track cost per qualified demo or proposal rather than surface-level impressions.",
      },
    ],
    deliverables: [
      "Ideal Customer Profile (ICP) & ABM audience segmentation",
      "LinkedIn Insight Tag & conversion event setup",
      "Campaign build across Sponsored Content & Lead Gen Forms",
      "B2B offer & lead-magnet funnel alignment",
      "Exclusion rules for competitors, students, and non-buyers",
      "Executive reporting on CPL and pipeline contribution",
    ],
    process: [
      {
        step: "01",
        title: "ICP & Account List Definition",
        description:
          "Map target job titles, industries, company sizes, and buying committee roles.",
      },
      {
        step: "02",
        title: "Offer & Asset Alignment",
        description:
          "Pair high-value B2B assets—audits, benchmarks, or case frameworks—with native forms or landing pages.",
      },
      {
        step: "03",
        title: "Precision Campaign Deployment",
        description:
          "Launch tightly segmented campaigns with clean UTM tracking and Insight Tag rules.",
      },
      {
        step: "04",
        title: "Lead Quality & Bid Optimization",
        description:
          "Review lead company fit weekly and reallocate budget toward high-converting personas.",
      },
    ],
    faqs: [
      {
        question: "Why are LinkedIn Ads more expensive per click than Google or Meta?",
        answer:
          "LinkedIn charges a premium for verified professional targeting. It performs best when your average contract value or customer lifetime value justifies higher CPLs in exchange for reaching exact decision-makers.",
      },
      {
        question: "What offers convert best on LinkedIn?",
        answer:
          "High-utility resources such as industry benchmarks, implementation checklists, calculators, and focused strategy consultations outperform generic 'Contact Us' ads.",
      },
    ],
    relatedArticleSlugs: [
      "marketing-analytics-attribution-blueprint",
      "google-ads-intent-matching-framework",
    ],
    relatedToolSlugs: ["cpl-calculator", "roi-calculator", "ctr-calculator"],
    ctaText: "Launch B2B LinkedIn Ads",
  },
  {
    slug: "seo",
    title: "SEO & Organic Growth",
    shortTitle: "SEO Services",
    pillar: "Organic Marketing",
    tagline: "Build compounding organic search visibility across traditional SERPs and AI answer engines.",
    description:
      "Technical SEO, topical content architecture, on-page optimization, and AEO/GEO-ready publishing systems designed to drive long-term qualified organic traffic.",
    seoTitle: "SEO & Organic Growth Services | Technical SEO, AEO & GEO — BeOSMM",
    metaDescription:
      "Grow sustainable organic traffic with BeOSMM SEO services. Technical audits, semantic content strategy, structured data, and AI search optimization.",
    heroBadge: "TECHNICAL SEO, AEO & GEO",
    benefits: [
      {
        title: "Technical Crawl & Speed Health",
        description:
          "Eliminate indexing blockers, duplicate canonicals, slow Core Web Vitals, and broken internal links.",
      },
      {
        title: "Commercial & Informational Clustering",
        description:
          "Build topic authority that captures both early-stage researchers and high-intent commercial buyers.",
      },
      {
        title: "AEO & GEO Optimization",
        description:
          "Structure answers, definitions, comparison tables, and JSON-LD schema so search engines and AI systems cite your brand accurately.",
      },
      {
        title: "Compounding Acquisition Economics",
        description:
          "Reduce long-term dependency on paid ads by building evergreen organic assets.",
      },
    ],
    deliverables: [
      "Comprehensive technical SEO & Core Web Vitals audit",
      "Keyword & search-intent topical map",
      "On-page optimization (titles, headings, internal linking, alt text)",
      "Structured data implementation (Schema.org JSON-LD)",
      "Editorial content briefs optimized for SEO, AEO, and GEO",
      "Google Search Console & organic conversion tracking",
    ],
    process: [
      {
        step: "01",
        title: "Technical & Indexability Audit",
        description:
          "Diagnose crawl errors, site architecture bottlenecks, rendering issues, and ranking opportunities.",
      },
      {
        step: "02",
        title: "Keyword & Content Roadmap",
        description:
          "Prioritize high-leverage service pages and educational clusters based on search intent.",
      },
      {
        step: "03",
        title: "On-Page & Schema Execution",
        description:
          "Upgrade semantic HTML, internal link architecture, canonical tags, and structured data.",
      },
      {
        step: "04",
        title: "Authority Publishing & Iteration",
        description:
          "Publish helpful, citation-worthy guides and refine pages based on Search Console impressions and CTR.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between SEO, AEO, and GEO?",
        answer:
          "SEO optimizes pages to rank in search engine results; AEO (Answer Engine Optimization) structures clear, direct answers and FAQs for featured snippets; GEO (Generative Engine Optimization) ensures AI search tools can easily extract, verify, and cite your expertise.",
      },
      {
        question: "How long does SEO take to show measurable results?",
        answer:
          "Technical fixes can improve indexing within weeks, while competitive keyword rankings and compounding organic traffic typically build meaningfully over 3 to 6+ months.",
      },
    ],
    relatedArticleSlugs: [
      "technical-seo-aeo-geo-playbook",
      "nextjs-performance-conversion-architecture",
    ],
    relatedToolSlugs: ["conversion-rate-calculator", "ctr-calculator", "roi-calculator"],
    ctaText: "Request an SEO Audit",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    shortTitle: "Social Media Management",
    pillar: "Social Media Management",
    tagline: "Consistent, brand-aligned content systems that build authority and audience trust.",
    description:
      "Strategic social media planning, content creation, editorial calendars, channel management, and engagement reporting tailored for modern brands.",
    seoTitle: "Social Media Management & Content Strategy Services — BeOSMM",
    metaDescription:
      "Build brand authority and consistent engagement with BeOSMM Social Media Management. Strategy, content creation, editorial calendars, and analytics.",
    heroBadge: "BRAND AUTHORITY & DISTRIBUTION",
    benefits: [
      {
        title: "Strategy Before Posting",
        description:
          "Every post maps to defined content pillars—education, authority, product proof, and community—rather than random filler.",
      },
      {
        title: "Platform-Native Formats",
        description:
          "Tailored messaging for LinkedIn thought leadership, Instagram visual carousels/reels, and X industry commentary.",
      },
      {
        title: "Predictable Content Cadence",
        description:
          "Structured monthly content calendars with clear review workflows and consistent visual branding.",
      },
      {
        title: "Audience & Traffic Integration",
        description:
          "Turn social attention into newsletter subscribers, resource downloads, and qualified inquiries.",
      },
    ],
    deliverables: [
      "Channel audit & brand voice guidelines",
      "Monthly multi-platform content calendar",
      "Copywriting, carousel direction, and short-form content scripts",
      "Scheduling, publishing, and profile optimization",
      "Community engagement & comment monitoring guidelines",
      "Monthly reach, engagement, and referral traffic analytics",
    ],
    process: [
      {
        step: "01",
        title: "Brand Voice & Audience Discovery",
        description:
          "Define content pillars, visual standards, and core topics your ideal audience cares about.",
      },
      {
        step: "02",
        title: "Editorial Calendar Architecture",
        description:
          "Plan monthly themes balancing educational insights, brand perspectives, and conversion CTAs.",
      },
      {
        step: "03",
        title: "Production & Publishing",
        description:
          "Craft platform-specific posts, review batches efficiently, and publish on optimal schedules.",
      },
      {
        step: "04",
        title: "Performance Analysis & Refinement",
        description:
          "Double down on top-performing formats and topics using retention and click-through data.",
      },
    ],
    faqs: [
      {
        question: "Which platforms do you focus on for Social Media Management?",
        answer:
          "We primarily manage LinkedIn, Instagram, X, and YouTube Shorts/content distribution depending on where your buyers and audience are most active.",
      },
      {
        question: "How does organic social connect to lead generation?",
        answer:
          "Organic social builds trust before a prospect ever visits your website, improving ad conversion rates and driving steady inbound clicks to resources and service pages.",
      },
    ],
    relatedArticleSlugs: [
      "ai-workflows-for-digital-marketers",
      "high-income-digital-skills-roadmap",
    ],
    relatedToolSlugs: ["ctr-calculator", "conversion-rate-calculator"],
    ctaText: "Discuss Social Strategy",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    pillar: "Website Development",
    tagline: "Fast, accessible, SEO-ready websites and landing pages engineered to convert traffic into revenue.",
    description:
      "Custom business websites, high-converting landing pages, and responsive Next.js web applications built for speed, search visibility, and lead generation.",
    seoTitle: "Website Development Services | High-Speed Next.js & Conversion UX — BeOSMM",
    metaDescription:
      "Build fast, SEO-friendly business websites and landing pages with BeOSMM. Responsive design, clean code, analytics integration, and conversion focus.",
    heroBadge: "CONVERSION WEB ENGINEERING",
    benefits: [
      {
        title: "Performance-First Architecture",
        description:
          "Built on modern React and Next.js with optimized assets, clean semantics, and sub-second page transitions.",
      },
      {
        title: "Built-In Technical SEO",
        description:
          "Clean URL structures, dynamic sitemaps, structured data, canonicals, and mobile-first layouts out of the box.",
      },
      {
        title: "Conversion-Focused UX",
        description:
          "Clear visual hierarchy, persuasive offer framing, frictionless lead forms, and verified analytics tracking.",
      },
      {
        title: "Scalable Content & CMS Readiness",
        description:
          "Maintainable architectures supporting MDX or headless CMS workflows so your team can publish effortlessly.",
      },
    ],
    deliverables: [
      "Information architecture, wireframes & responsive UI design",
      "Production Next.js + TypeScript + Tailwind CSS build",
      "Mobile, tablet, and desktop cross-browser QA",
      "Technical SEO, Open Graph, sitemap & Schema.org markup",
      "GA4, GTM & lead form API integration",
      "Vercel deployment setup & editorial documentation",
    ],
    process: [
      {
        step: "01",
        title: "Goals, Sitemap & Messaging",
        description:
          "Define target user journeys, service positioning, and conversion objectives for every page.",
      },
      {
        step: "02",
        title: "Design System & UI Architecture",
        description:
          "Establish typography, brand colors, reusable components, and responsive page layouts.",
      },
      {
        step: "03",
        title: "Full-Stack Development & SEO",
        description:
          "Build clean components, API routes, CMS pipelines, and structured metadata.",
      },
      {
        step: "04",
        title: "QA, Lighthouse Optimization & Launch",
        description:
          "Verify accessibility, Core Web Vitals, mobile responsiveness, and tracking before going live.",
      },
    ],
    faqs: [
      {
        question: "Why build business websites with Next.js instead of heavy page builders?",
        answer:
          "Next.js delivers faster load speeds, cleaner HTML for search engines, stronger security, and full flexibility for custom calculators, CMS integrations, and conversion tracking.",
      },
      {
        question: "Will I be able to publish blog articles without editing code?",
        answer:
          "Yes. We structure projects for clean Markdown/MDX workflows and seamless headless CMS integration such as Sanity so publishing stays simple.",
      },
    ],
    relatedArticleSlugs: [
      "nextjs-performance-conversion-architecture",
      "technical-seo-aeo-geo-playbook",
    ],
    relatedToolSlugs: ["conversion-rate-calculator", "roi-calculator"],
    ctaText: "Start Your Website Project",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesData.find((s) => s.slug === slug);
}
