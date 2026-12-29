import { siteConfig } from "@/config/site";

export default function Schema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/beosmm-logo.png`,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      url: `${siteConfig.url}/about#founder`,
      sameAs: [siteConfig.founder.linkedin, siteConfig.founder.github],
    },
    sameAs: [
      siteConfig.socials.linkedin,
      siteConfig.socials.x,
      siteConfig.socials.instagram,
      siteConfig.socials.youtube,
      siteConfig.socials.github,
    ],
    knowsAbout: [
      "Digital Marketing",
      "Performance Marketing",
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "Technical SEO",
      "Artificial Intelligence",
      "Website Development",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: siteConfig.url,
    description: siteConfig.tagline,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/insights?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
