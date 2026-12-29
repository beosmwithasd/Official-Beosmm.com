export interface NavSubItem {
  title: string;
  description: string;
  href: string;
  iconName: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const mainNavigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        title: "All Growth Services",
        description: "Explore how BeOSMM partners with businesses from strategy to execution.",
        href: "/services",
        iconName: "Layers",
      },
      {
        title: "Performance Marketing",
        description: "Google, Meta, and LinkedIn Ads engineered for measurable ROI.",
        href: "/services/performance-marketing",
        iconName: "BarChart3",
      },
      {
        title: "Search Engine Optimization",
        description: "Technical SEO, content architecture, and organic search visibility.",
        href: "/services/seo",
        iconName: "Search",
      },
      {
        title: "Social Media Management",
        description: "Strategic content creation, channel governance, and audience growth.",
        href: "/services/social-media-management",
        iconName: "Share2",
      },
      {
        title: "Website Development",
        description: "Fast, responsive, conversion-focused Next.js business websites.",
        href: "/services/website-development",
        iconName: "Layout",
      },
    ],
  },
  {
    label: "Blogs",
    href: "/insights",
    children: [
      {
        title: "All Blog & Insights",
        description: "Browse the complete BeOSMM editorial library and practical playbooks.",
        href: "/insights",
        iconName: "BookOpen",
      },
      {
        title: "AI & Technology",
        description: "Practical AI tools, automation workflows, and modern tech guides.",
        href: "/ai-technology",
        iconName: "Bot",
      },
      {
        title: "Career & Growth",
        description: "High-leverage digital skills, career positioning, and execution systems.",
        href: "/career-skills",
        iconName: "GraduationCap",
      },
      {
        title: "Personal Growth",
        description: "Decision frameworks, productivity habits, and digital mindset.",
        href: "/growth",
        iconName: "Compass",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      {
        title: "Free Tools & Calculators",
        description: "ROAS, ROI, CPL, CPC, CTR, and Conversion Rate calculators.",
        href: "/tools",
        iconName: "Calculator",
      },
      {
        title: "Resource Library",
        description: "Marketing templates, content calendars, SEO & Google Ads checklists.",
        href: "/resources",
        iconName: "FolderDown",
      },
      {
        title: "Case Studies",
        description: "Structured strategy, execution, and measurable campaign breakdowns.",
        href: "/case-studies",
        iconName: "FileCheck2",
      },
      {
        title: "About BeOSMM",
        description: "Our editorial mission, principles, and founder Ashad.",
        href: "/about",
        iconName: "Info",
      },
    ],
  },
];

export const footerNavigation = {
  platform: [
    { label: "Home", href: "/" },
    { label: "Insights & Articles", href: "/insights" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Free Calculators", href: "/tools" },
    { label: "Resource Library", href: "/resources" },
    { label: "About BeOSMM", href: "/about" },
  ],
  topics: [
    { label: "Digital Marketing", href: "/digital-marketing" },
    { label: "AI & Technology", href: "/ai-technology" },
    { label: "Career & Skills", href: "/career-skills" },
    { label: "Personal Growth", href: "/growth" },
    { label: "RSS Feed", href: "/feed.xml" },
  ],
  services: [
    { label: "All Services", href: "/services" },
    { label: "Performance Marketing", href: "/services/performance-marketing" },
    { label: "Google Ads", href: "/services/google-ads" },
    { label: "Meta Ads", href: "/services/meta-ads" },
    { label: "LinkedIn Ads", href: "/services/linkedin-ads" },
    { label: "SEO Services", href: "/services/seo" },
    { label: "Social Media Management", href: "/services/social-media-management" },
    { label: "Website Development", href: "/services/website-development" },
  ],
  legal: [
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};
