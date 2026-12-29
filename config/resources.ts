export type ResourceCategory =
  | "Marketing Templates"
  | "Content Calendars"
  | "SEO Checklists"
  | "Google Ads Checklists"
  | "Digital Marketing Guides"
  | "Downloadable Resources";

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  format: string;
  description: string;
  highlights: string[];
  downloadPath: string;
  fileName: string;
}

export const resourceCategories: ResourceCategory[] = [
  "Marketing Templates",
  "Content Calendars",
  "SEO Checklists",
  "Google Ads Checklists",
  "Digital Marketing Guides",
  "Downloadable Resources",
];

export const resourcesData: ResourceItem[] = [
  {
    id: "google-ads-launch-checklist",
    title: "Google Ads Pre-Launch & Audit Checklist",
    category: "Google Ads Checklists",
    format: "Markdown Checklist (.md)",
    description:
      "A systematic verification checklist covering conversion tracking, match types, negative keyword hygiene, location settings, and extension readiness before launching spend.",
    highlights: [
      "Auto-apply & broad match safeguards",
      "Enhanced conversions & GA4 verification",
      "Location targeting & exclusion controls",
      "Negative keyword baseline structure",
    ],
    downloadPath: "/downloads/google-ads-launch-checklist.md",
    fileName: "beosmm-google-ads-checklist.md",
  },
  {
    id: "technical-seo-aeo-checklist",
    title: "Technical SEO, AEO & GEO Optimization Checklist",
    category: "SEO Checklists",
    format: "Markdown Checklist (.md)",
    description:
      "An operational checklist for crawlability, Core Web Vitals, canonical integrity, internal linking, JSON-LD schema, and AI-answer formatting.",
    highlights: [
      "Sitemap, robots.txt & canonical verification",
      "Heading hierarchy & semantic structure",
      "Schema.org coverage (Article, Service, FAQ)",
      "AEO/GEO direct-answer & table checks",
    ],
    downloadPath: "/downloads/technical-seo-aeo-checklist.md",
    fileName: "beosmm-seo-aeo-checklist.md",
  },
  {
    id: "multi-channel-content-calendar",
    title: "30-Day Multi-Channel Content Calendar Template",
    category: "Content Calendars",
    format: "CSV Spreadsheet (.csv)",
    description:
      "A ready-to-import CSV editorial planner mapping publication dates, content pillars, target formats, primary keywords, and conversion CTAs.",
    highlights: [
      "LinkedIn, X, Instagram & Blog columns",
      "Content pillar & funnel stage tagging",
      "Primary CTA & UTM tracking fields",
      "Opens cleanly in Excel, Sheets & Notion",
    ],
    downloadPath: "/downloads/multi-channel-content-calendar.csv",
    fileName: "beosmm-content-calendar-template.csv",
  },
  {
    id: "paid-media-brief-template",
    title: "Performance Marketing Campaign Brief Template",
    category: "Marketing Templates",
    format: "Markdown Template (.md)",
    description:
      "Align offers, target personas, unit economics targets (target CPL, break-even ROAS), creative angles, and tracking tags before launching paid campaigns.",
    highlights: [
      "Target CPA/CPL & ROAS guardrails",
      "Audience persona & objection mapping",
      "Creative hook & landing page alignment",
      "UTM naming convention standard",
    ],
    downloadPath: "/downloads/performance-campaign-brief.md",
    fileName: "beosmm-campaign-brief-template.md",
  },
  {
    id: "digital-growth-analytics-guide",
    title: "Marketing Analytics & Attribution Starter Guide",
    category: "Digital Marketing Guides",
    format: "Markdown Guide (.md)",
    description:
      "A practical reference guide explaining GA4 conversion events, UTM governance, funnel diagnostics, and connecting ad spend to real pipeline.",
    highlights: [
      "Primary vs. secondary conversion rules",
      "Clean UTM parameter taxonomy",
      "Channel diagnostic framework",
      "Consent-aware analytics architecture",
    ],
    downloadPath: "/downloads/marketing-analytics-guide.md",
    fileName: "beosmm-analytics-starter-guide.md",
  },
  {
    id: "utm-builder-sheet-template",
    title: "Campaign UTM Taxonomy & Naming Template",
    category: "Downloadable Resources",
    format: "CSV Spreadsheet (.csv)",
    description:
      "Standardize campaign URL tagging across Google Ads, Meta Ads, LinkedIn Ads, email newsletters, and social channels to eliminate dark-traffic attribution gaps.",
    highlights: [
      "Source, medium & campaign standards",
      "Ad set & creative variant naming",
      "Pre-structured example rows",
      "Ready for Google Sheets or Excel",
    ],
    downloadPath: "/downloads/utm-taxonomy-template.csv",
    fileName: "beosmm-utm-taxonomy-template.csv",
  },
];
