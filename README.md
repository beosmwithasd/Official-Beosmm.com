# BeOSMM — Digital Growth, Marketing & AI Knowledge Platform

> *"Digital Growth on Skills, Income, and Mindset."*

Production-ready Next.js (App Router) website for **BeOSMM** (`beosmm.com`), engineered as an independent digital knowledge publication, interactive marketing tools suite, and conversion-focused client acquisition platform.

---

## Architecture & Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (`#050505` Primary Black, `#151515` Charcoal, `#E50914` Primary Red, `#FF3030` Bright Red, `#8B0000` Deep Red, `#FFFFFF` Pure White, `#F5F5F5` Off White)
- **Typography:** `Space Grotesk`, `Inter`, and `JetBrains Mono` via `next/font/google`
- **Animations & Icons:** Framer Motion + Lucide Icons
- **Content Engine:** Markdown/MDX (`content/articles/*.mdx`) via `next-mdx-remote` + `gray-matter` + `remark-gfm`, abstracted behind `lib/cms/` for future **Sanity.io** headless CMS integration
- **Forms & Email:** Zod validation + honeypot spam protection + Resend API integration (`/api/contact` and `/api/newsletter`)
- **SEO, AEO & GEO:** Dynamic `sitemap.xml`, `robots.txt`, RSS feed (`/feed.xml`), canonical URLs, Open Graph metadata, and JSON-LD structured data (`Organization`, `WebSite`, `Person`, `BlogPosting`, `Service`, `BreadcrumbList`, `FAQPage`)

---

## Pages & Routes

- **Core:** `/`, `/about`, `/contact`, `/privacy`, `/terms`, `/cookies`, custom `404`
- **Topic Hubs:** `/digital-marketing`, `/ai-technology`, `/career-skills`, `/growth`
- **Editorial Engine:** `/insights`, `/insights/[slug]` (with TOC, reading progress bar, social sharing, FAQs, related articles, and service CTA)
- **Services:** `/services` + 7 dedicated landing pages:
  - `/services/performance-marketing`
  - `/services/google-ads`
  - `/services/meta-ads`
  - `/services/linkedin-ads`
  - `/services/seo`
  - `/services/social-media-management`
  - `/services/website-development`
- **Free Calculators (`/tools`):**
  - `/tools/roas-calculator`
  - `/tools/roi-calculator`
  - `/tools/cpl-calculator`
  - `/tools/cpc-calculator`
  - `/tools/ctr-calculator`
  - `/tools/conversion-rate-calculator`
- **Resource Library:** `/resources` (downloadable checklists, templates, and CSV calendars in `public/downloads/`)
- **Case Studies:** `/case-studies`, `/case-studies/[slug]` (hides unpublished drafts automatically; only verified published case studies appear)

---

## 1. Local Installation

```bash
git clone https://github.com/beosmwithasd/Official-Beosmm.com.git
cd Official-Beosmm.com
npm install
cp .env.example .env.local
```

Update `.env.local` with your environment keys:

- `NEXT_PUBLIC_SITE_URL=http://localhost:3000` (use `https://beosmm.com` in production)
- `RESEND_API_KEY=` (required for `/api/contact`; never commit private keys)
- `RESEND_FROM_EMAIL=` and `CONTACT_RECIPIENT_EMAIL=`
- `RESEND_AUDIENCE_ID=` or `NEWSLETTER_WEBHOOK_URL=` (required for `/api/newsletter`)
- Optional analytics: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`
- Optional contact channels: `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`

Start local development:

```bash
npm run dev
# Open http://localhost:3000
```

Run verification checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

---

## 2. GitHub Connection Instructions

This project is connected to `https://github.com/beosmwithasd/Official-Beosmm.com`.
Verify `.env.local` is ignored (`.gitignore` already excludes `.env`, `.env*.local`, `.next`, `node_modules`).

```bash
git add .
git commit -m "Update BeOSMM platform"
git branch -M main
git remote set-url origin https://github.com/beosmwithasd/Official-Beosmm.com.git
git push -u origin main
```

---

## 3. Vercel Deployment Instructions

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the `beosmwithasd/Official-Beosmm.com` GitHub repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Under **Environment Variables**, add your production values from `.env.example` (`NEXT_PUBLIC_SITE_URL=https://beosmm.com`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_RECIPIENT_EMAIL`, analytics IDs, etc.).
5. Click **Deploy**.
6. Once verified on the `.vercel.app` preview URL, connect your custom domain `beosmm.com` under **Project Settings → Domains** and verify SSL + DNS records before switching production traffic.

---

## 4. Content Publishing Instructions

### Publishing Articles (MDX)

1. Create a new `.mdx` file inside `content/articles/` (for example `content/articles/my-new-guide.mdx`).
2. Add frontmatter fields:
   - `title`, `slug`, `description`, `featuredImage`, `featuredImageAlt`
   - `category`: `"Digital Marketing" | "Artificial Intelligence" | "Technology" | "Career & Skills" | "Personal Growth"`
   - `tags`, `publishedAt`, `updatedAt`, `seoTitle`, `metaDescription`
   - `targetServiceSlug`, `relatedSlugs`, `featured`, `faqs`
   - `status`: `"draft"` (hidden from site, search, RSS, and sitemap) or `"published"` (live)
3. Commit and push to `main`—Vercel automatically rebuilds and publishes the article, updates `/insights`, `/feed.xml`, `/api/search`, and `/sitemap.xml`.

### Publishing Verified Case Studies

1. Copy `content/case-studies/template-case-study.json` to `content/case-studies/<slug>.json`.
2. Fill in verified client challenge, strategy, execution, campaign performance, measurable results, and key learnings.
3. Change `"status": "draft"` to `"status": "published"`. Unpublished drafts stay hidden automatically.

### Future Headless CMS Migration (Sanity)

All pages load articles and case studies through `lib/cms/index.ts`. Ready-to-use GROQ queries and environment hooks live in `lib/cms/sanity.ts` so you can connect Sanity Studio later for non-code dashboard publishing without redesigning pages.
