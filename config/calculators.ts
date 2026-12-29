export interface CalculatorFAQ {
  question: string;
  answer: string;
}

export interface CalculatorDefinition {
  slug:
    | "roas-calculator"
    | "roi-calculator"
    | "cpl-calculator"
    | "cpc-calculator"
    | "ctr-calculator"
    | "conversion-rate-calculator";
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  formulaLabel: string;
  formulaEquation: string;
  explanation: string[];
  example: {
    scenario: string;
    calculation: string;
    takeaway: string;
  };
  benchmarks: string[];
  faqs: CalculatorFAQ[];
  relatedServiceSlug: string;
  relatedArticleSlug: string;
}

export const calculatorsData: CalculatorDefinition[] = [
  {
    slug: "roas-calculator",
    title: "ROAS Calculator (Return on Ad Spend)",
    shortTitle: "ROAS Calculator",
    badge: "PAID MEDIA PROFITABILITY",
    description:
      "Calculate your Return on Ad Spend, revenue multiple, break-even ROAS based on profit margin, and net profit after ad spend.",
    seoTitle: "Free ROAS Calculator & Break-Even ROAS Formula — BeOSMM",
    metaDescription:
      "Calculate Return on Ad Spend (ROAS) and break-even ROAS from your profit margin. Includes formula, worked example, and ad profitability benchmarks.",
    formulaLabel: "ROAS Formula",
    formulaEquation: "ROAS = (Revenue from Ads ÷ Ad Spend) × 100%  |  Break-Even ROAS = 1 ÷ Gross Margin",
    explanation: [
      "Return on Ad Spend (ROAS) measures how much gross revenue your advertising generates for every dollar spent on media.",
      "A high ROAS alone does not guarantee profit. Comparing your actual ROAS against your Break-Even ROAS (derived from your gross profit margin) shows whether scaling a campaign creates net profit or loses money after cost of goods sold.",
    ],
    example: {
      scenario: "You spend $2,500 on Google & Meta Ads and generate $10,000 in attributed revenue with a 50% gross margin.",
      calculation: "ROAS = $10,000 ÷ $2,500 = 4.0x (400%). Break-Even ROAS = 1 ÷ 0.50 = 2.0x. Net profit after COGS & ad spend = $2,500.",
      takeaway: "Because 4.0x exceeds the 2.0x break-even threshold, the campaign has room to scale while maintaining profitability.",
    },
    benchmarks: [
      "Below Break-Even ROAS: Campaign loses money on every conversion after product/delivery costs.",
      "1.0x – 1.5x above Break-Even: Healthy zone for high-volume scaling or high-LTV subscription offers.",
      "3.0x+ above Break-Even: Strong efficiency; evaluate whether higher bids can capture more impression share.",
    ],
    faqs: [
      {
        question: "What is the difference between ROAS and ROI?",
        answer:
          "ROAS compares gross ad-attributed revenue strictly against media spend, while ROI accounts for total investment including agency fees, creative production, software, and product fulfillment costs.",
      },
      {
        question: "What is a good ROAS?",
        answer:
          "A 'good' ROAS depends entirely on your profit margins and repeat purchase rate. A business with an 80% software margin can scale profitably at 2.0x ROAS, whereas a 25% margin retailer requires at least 4.0x just to break even.",
      },
    ],
    relatedServiceSlug: "performance-marketing",
    relatedArticleSlug: "google-ads-intent-matching-framework",
  },
  {
    slug: "roi-calculator",
    title: "Marketing ROI Calculator (Return on Investment)",
    shortTitle: "ROI Calculator",
    badge: "INVESTMENT EFFICIENCY",
    description:
      "Measure true Marketing Return on Investment percentage, net financial gain, and capital payback multiple across total campaign costs.",
    seoTitle: "Free Marketing ROI Calculator & Formula — BeOSMM",
    metaDescription:
      "Compute net marketing ROI percentage, total gain, and return multiple using revenue and full campaign investment costs.",
    formulaLabel: "ROI Formula",
    formulaEquation: "ROI (%) = ((Attributed Revenue − Total Investment) ÷ Total Investment) × 100",
    explanation: [
      "Return on Investment (ROI) evaluates overall profitability by comparing net gain against total capital deployed—including ad spend, production, tools, and management.",
      "Unlike channel-specific efficiency metrics, ROI gives founders and marketing leads a direct financial view of whether a growth initiative outperforms alternative uses of capital.",
    ],
    example: {
      scenario: "A quarter-long B2B campaign costs $6,000 in total (media + landing page + creative) and closes $21,000 in revenue.",
      calculation: "Net Gain = $21,000 − $6,000 = $15,000. ROI = ($15,000 ÷ $6,000) × 100 = 250%.",
      takeaway: "Every $1 invested returned $3.50 in gross revenue and $2.50 in net return before overhead.",
    },
    benchmarks: [
      "0% ROI: Campaign broke even on direct investment.",
      "100% – 300% ROI: Solid commercial return for multi-channel acquisition.",
      "300%+ ROI: High-leverage growth channel ready for capacity expansion.",
    ],
    faqs: [
      {
        question: "Should I include management and tool costs in Marketing ROI?",
        answer:
          "Yes. Including creative production, landing page build, software, and agency or internal labor gives an honest measure of campaign profitability.",
      },
      {
        question: "How can I improve negative marketing ROI?",
        answer:
          "Audit conversion tracking first, cut low-intent spend, improve landing page conversion rates, and focus budget on high-margin offers.",
      },
    ],
    relatedServiceSlug: "performance-marketing",
    relatedArticleSlug: "marketing-analytics-attribution-blueprint",
  },
  {
    slug: "cpl-calculator",
    title: "CPL Calculator (Cost Per Lead)",
    shortTitle: "CPL Calculator",
    badge: "LEAD GENERATION ECONOMICS",
    description:
      "Calculate Cost Per Lead, implied Customer Acquisition Cost (CAC) from your sales close rate, and cost per click efficiency.",
    seoTitle: "Free CPL Calculator (Cost Per Lead & Implied CAC) — BeOSMM",
    metaDescription:
      "Calculate your Cost Per Lead (CPL) and estimated Customer Acquisition Cost (CAC) based on ad spend, leads generated, and sales close rate.",
    formulaLabel: "CPL Formula",
    formulaEquation: "CPL = Total Campaign Spend ÷ Total Qualified Leads  |  Implied CAC = CPL ÷ Close Rate",
    explanation: [
      "Cost Per Lead (CPL) tells you how much media budget is required to generate a single inquiry, demo request, or lead form submission.",
      "Evaluating CPL alongside your sales team's close rate reveals your true Customer Acquisition Cost (CAC), preventing the common mistake of celebrating cheap leads that never turn into paying clients.",
    ],
    example: {
      scenario: "You invest $3,000 on Search & LinkedIn Ads, generating 60 qualified leads with a 20% close rate.",
      calculation: "CPL = $3,000 ÷ 60 = $50.00 per lead. Implied CAC = $50 ÷ 0.20 = $250 per closed customer.",
      takeaway: "If your average customer gross profit is $1,500, a $50 CPL yields a healthy 6:1 LTV-to-CAC ratio.",
    },
    benchmarks: [
      "Track Cost Per Qualified Lead (CPQL), not just raw form fills.",
      "Ensure lead response time is under 15 minutes to protect close rates.",
      "Pair CPL analysis with CRM pipeline stage tracking.",
    ],
    faqs: [
      {
        question: "Why did my CPL drop while revenue stayed flat?",
        answer:
          "Lowering CPL by loosening targeting or using frictionless forms often attracts lower-intent prospects. Always evaluate CPL together with qualification rate and close rate.",
      },
      {
        question: "How do I lower CPL without sacrificing lead quality?",
        answer:
          "Improve landing page clarity, tighten negative keywords, match ad messaging directly to the offer, and split-test clear value propositions.",
      },
    ],
    relatedServiceSlug: "google-ads",
    relatedArticleSlug: "google-ads-intent-matching-framework",
  },
  {
    slug: "cpc-calculator",
    title: "CPC Calculator (Cost Per Click)",
    shortTitle: "CPC Calculator",
    badge: "TRAFFIC COST DIAGNOSTIC",
    description:
      "Compute exact Cost Per Click, implied CPM (cost per thousand impressions), and expected click volume for a planned budget.",
    seoTitle: "Free CPC Calculator (Cost Per Click & Budget Planner) — BeOSMM",
    metaDescription:
      "Calculate Cost Per Click (CPC), effective CPM, and expected click volume from your advertising budget and impressions.",
    formulaLabel: "CPC Formula",
    formulaEquation: "CPC = Total Ad Spend ÷ Total Clicks",
    explanation: [
      "Cost Per Click (CPC) measures the average price paid each time a user clicks your advertisement.",
      "CPC reflects both market competition and ad relevance. Higher Quality Scores on Google Ads or stronger thumbstop/CTR rates on Meta and LinkedIn directly push your effective CPC downward.",
    ],
    example: {
      scenario: "You spend $1,200 across search campaigns and receive 800 clicks from 20,000 impressions.",
      calculation: "CPC = $1,200 ÷ 800 = $1.50 per click. CTR = 4.0%. Effective CPM = ($1,200 ÷ 20,000) × 1,000 = $60.00.",
      takeaway: "Improving ad relevance to raise CTR can earn more clicks from the same $1,200 spend.",
    },
    benchmarks: [
      "High CPC is acceptable when commercial intent and conversion rates are high.",
      "Rising CPC over time often signals ad fatigue or increased auction competition.",
      "Always pair CPC with Conversion Rate to calculate true Cost Per Acquisition.",
    ],
    faqs: [
      {
        question: "Is a lower CPC always better?",
        answer:
          "No. Broad informational clicks can be cheap while rarely converting. High-intent commercial clicks cost more per click but frequently produce lower Cost Per Acquisition.",
      },
      {
        question: "How can I reduce CPC on Google Ads?",
        answer:
          "Increase Expected CTR and Ad Relevance by aligning keyword themes, ad headlines, and landing page copy while removing irrelevant search terms.",
      },
    ],
    relatedServiceSlug: "google-ads",
    relatedArticleSlug: "google-ads-intent-matching-framework",
  },
  {
    slug: "ctr-calculator",
    title: "CTR Calculator (Click-Through Rate)",
    shortTitle: "CTR Calculator",
    badge: "AD & SERP ENGAGEMENT",
    description:
      "Calculate Click-Through Rate percentage from impressions and clicks, plus estimate incremental traffic from CTR improvements.",
    seoTitle: "Free CTR Calculator (Click-Through Rate Formula) — BeOSMM",
    metaDescription:
      "Calculate Click-Through Rate (CTR) for Google Ads, Meta Ads, SEO search results, and email campaigns with actionable benchmarks.",
    formulaLabel: "CTR Formula",
    formulaEquation: "CTR (%) = (Total Clicks ÷ Total Impressions) × 100",
    explanation: [
      "Click-Through Rate (CTR) represents the percentage of people who click your ad, organic search snippet, or email link after seeing it.",
      "In paid search and social auctions, CTR is a direct signal of message-market fit. Better CTR lifts Quality Scores, lowers CPC, and sends more qualified visitors to your landing pages without increasing budget.",
    ],
    example: {
      scenario: "An ad receives 25,000 impressions and generates 875 clicks.",
      calculation: "CTR = (875 ÷ 25,000) × 100 = 3.50%.",
      takeaway: "If creative and headline testing lifts CTR from 3.5% to 4.5% at the same impression volume, you gain 250 additional clicks.",
    },
    benchmarks: [
      "Google Search Ads: Typically 3%–7%+ on well-matched commercial intent.",
      "Meta Feed Ads: Often 1%–2.5%+ depending on offer and creative hook.",
      "LinkedIn Sponsored Content: Typically 0.4%–1.0%+ for B2B targeting.",
    ],
    faqs: [
      {
        question: "Can a high CTR hurt conversion performance?",
        answer:
          "Yes, if clickbait headlines attract curious non-buyers who bounce immediately. Aim for high CTR paired with honest qualification in your ad copy.",
      },
      {
        question: "How do I improve organic SEO CTR?",
        answer:
          "Write specific, benefit-led title tags, clean URLs, compelling meta descriptions, and add structured FAQ/product schema where applicable.",
      },
    ],
    relatedServiceSlug: "meta-ads",
    relatedArticleSlug: "technical-seo-aeo-geo-playbook",
  },
  {
    slug: "conversion-rate-calculator",
    title: "Conversion Rate Calculator (CVR)",
    shortTitle: "Conversion Rate Calculator",
    badge: "FUNNEL & CRO BENCHMARK",
    description:
      "Calculate landing page or funnel Conversion Rate percentage, visitors needed per conversion, and revenue per visitor.",
    seoTitle: "Free Conversion Rate Calculator (CVR & Revenue Per Visitor) — BeOSMM",
    metaDescription:
      "Calculate Conversion Rate (CVR) from visitors and conversions, plus Revenue Per Visitor and CRO impact modeling.",
    formulaLabel: "Conversion Rate Formula",
    formulaEquation: "CVR (%) = (Total Conversions ÷ Total Visitors or Sessions) × 100",
    explanation: [
      "Conversion Rate (CVR) measures the proportion of website visitors or ad clicks that complete a desired action—such as submitting a lead form, booking a consultation, or completing a purchase.",
      "Improving conversion rate is often the highest-leverage growth move available because doubling CVR cuts effective Customer Acquisition Cost in half without spending an extra dollar on ads.",
    ],
    example: {
      scenario: "A service landing page receives 4,000 sessions and captures 140 qualified inquiries.",
      calculation: "CVR = (140 ÷ 4,000) × 100 = 3.50%. Average visitors per conversion ≈ 28.6.",
      takeaway: "Raising CVR from 3.5% to 4.5% produces 40 additional inquiries from the exact same traffic volume.",
    },
    benchmarks: [
      "B2B Lead Landing Pages: Frequently 2%–5%+ depending on offer friction.",
      "High-Intent Search Landing Pages: Top performers reach 5%–10%+ with tight message match.",
      "Speed matters: Sub-2-second mobile load times consistently protect conversion rates.",
    ],
    faqs: [
      {
        question: "What causes low landing page conversion rates?",
        answer:
          "Common bottlenecks include weak above-the-fold value propositions, mismatch between ad promise and landing page headline, slow mobile load speed, and overly complex forms.",
      },
      {
        question: "Should I calculate CVR using sessions or clicks?",
        answer:
          "Use sessions for on-site CRO evaluation, and compare ad clicks to sessions to ensure slow page loads aren't causing click-to-session drop-off.",
      },
    ],
    relatedServiceSlug: "website-development",
    relatedArticleSlug: "nextjs-performance-conversion-architecture",
  },
];

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return calculatorsData.find((c) => c.slug === slug);
}
