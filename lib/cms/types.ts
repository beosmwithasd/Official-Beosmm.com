export type ArticleCategory =
  | "Digital Marketing"
  | "Artificial Intelligence"
  | "Technology"
  | "Career & Skills"
  | "Personal Growth";

export type ContentStatus = "draft" | "published";

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface ArticleAuthor {
  name: string;
  role: string;
  avatar: string;
  bio?: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: 2 | 3;
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  description: string;
  featuredImage: string;
  featuredImageAlt: string;
  category: ArticleCategory;
  tags: string[];
  author: ArticleAuthor;
  publishedAt: string;
  updatedAt: string;
  readingTime?: string;
  seoTitle: string;
  metaDescription: string;
  relatedSlugs?: string[];
  targetServiceSlug?: string;
  featured?: boolean;
  status: ContentStatus;
  faqs?: ArticleFAQ[];
}

export interface Article extends ArticleFrontmatter {
  readingTime: string;
  content: string;
  tableOfContents: TableOfContentsItem[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: "Performance Marketing" | "Organic Growth" | "Social Media" | "Website Development";
  servicesProvided: string[];
  timeline: string;
  summary: string;
  status: ContentStatus;
  metrics: CaseStudyMetric[];
  challenge: {
    headline: string;
    description: string;
    bulletPoints: string[];
  };
  strategy: {
    headline: string;
    description: string;
    bulletPoints: string[];
  };
  execution: {
    headline: string;
    description: string;
    bulletPoints: string[];
  };
  campaignPerformance: {
    headline: string;
    description: string;
    bulletPoints: string[];
  };
  measurableResults: {
    headline: string;
    description: string;
    bulletPoints: string[];
  };
  keyLearnings: string[];
}
