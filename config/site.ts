export const siteConfig = {
  brandName: "BeOSMM",
  domain: "beosmm.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://beosmm.com",
  tagline: "Digital Growth on Skills, Income, and Mindset.",
  founder: {
    name: "Ashad",
    role: "Founder & Digital Growth Strategist",
    bio: "Ashad is the founder of BeOSMM, focusing on performance marketing, technical SEO, applied AI workflows, and conversion-driven web architecture.",
    image: "/images/ashad-profile.jpg",
    linkedin: "https://www.linkedin.com/in/beosmwithasd/",
    github: "https://github.com/beosmwithasd",
  },
  industry: "Digital Marketing, AI, Technology and Digital Growth",
  description:
    "BeOSMM is an independent digital growth knowledge platform and performance marketing partner covering digital marketing, artificial intelligence, technology, career skills, and measurable business growth.",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@beosmm.com",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    get whatsappUrl(): string | null {
      if (!this.whatsappNumber) return null;
      const digits = this.whatsappNumber.replace(/[^\d]/g, "");
      if (!digits) return null;
      return `https://wa.me/${digits}?text=${encodeURIComponent(
        "Hello BeOSMM team, I would like to discuss digital growth services."
      )}`;
    },
  },
  socials: {
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/beosmwithasd/",
    x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/beosmwithasd",
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/beosmm/",
    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@beosmm",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/beosmwithasd",
  },
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
} as const;
