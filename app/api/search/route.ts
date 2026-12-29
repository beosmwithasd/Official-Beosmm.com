import { NextResponse } from "next/server";
import { getPublishedArticles, getPublishedCaseStudies } from "@/lib/cms";
import { servicesData } from "@/config/services";
import { calculatorsData } from "@/config/calculators";
import { resourcesData } from "@/config/resources";

export interface SearchIndexItem {
  type: "Article" | "Service" | "Tool" | "Resource" | "Case Study";
  title: string;
  description: string;
  href: string;
  category: string;
}

export async function GET() {
  const articles: SearchIndexItem[] = getPublishedArticles().map((a) => ({
    type: "Article",
    title: a.title,
    description: a.description,
    href: `/insights/${a.slug}`,
    category: a.category,
  }));

  const services: SearchIndexItem[] = servicesData.map((s) => ({
    type: "Service",
    title: s.title,
    description: s.description,
    href: `/services/${s.slug}`,
    category: s.pillar,
  }));

  const tools: SearchIndexItem[] = calculatorsData.map((t) => ({
    type: "Tool",
    title: t.shortTitle,
    description: t.description,
    href: `/tools/${t.slug}`,
    category: "Free Calculators",
  }));

  const resources: SearchIndexItem[] = resourcesData.map((r) => ({
    type: "Resource",
    title: r.title,
    description: r.description,
    href: `/resources#${r.id}`,
    category: r.category,
  }));

  const caseStudies: SearchIndexItem[] = getPublishedCaseStudies().map((c) => ({
    type: "Case Study",
    title: c.title,
    description: c.summary,
    href: `/case-studies/${c.slug}`,
    category: c.category,
  }));

  return NextResponse.json({
    items: [...articles, ...services, ...tools, ...resources, ...caseStudies],
  });
}
