# Phase 11 & Deployment Guide — Maagoi India Website

## 1. Architecture Summary
- **Framework:** Next.js App Router (`next@16.5.0`), React 19, TypeScript, Tailwind CSS v4
- **Typography:** `Plus Jakarta Sans` (headings) + `Inter` (body & buttons) via `next/font/google`
- **Motion:** `motion` (Motion for React) with `prefers-reduced-motion` support
- **Content Workflow:** MDX articles in `src/content/insights/*.mdx` parsed via `gray-matter` and `next-mdx-remote/rsc`
- **Media:** Authentic Maagoi India logo and event photographs stored locally in `public/images/` and optimized via `next/image` (AVIF/WebP)

---

## 2. Environment Variables
Create `.env.local` (or configure in Vercel / hosting provider) when ready to enable live analytics:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

Analytics scripts remain gated until the visitor grants consent via the bottom-right consent banner (`maagoi_analytics_consent` in `localStorage`).

---

## 3. Enquiry Form Integration (`/api/enquiry`)
`src/app/api/enquiry/route.ts` validates all required corporate fields (`name`, `company`, `email`, `phone`, `requirements`), generates a unique reference ID (`MG-...`), and logs structured enquiry payloads.
To forward submissions to email/CRM in production, connect an email provider (e.g., Resend, SendGrid, or AWS SES) or CRM webhook inside `src/app/api/enquiry/route.ts`.

---

## 4. SEO & Redirects Verification
- **301 Redirects:** Configured in `next.config.ts` mapping all legacy WordPress URLs (`/company-overview`, `/about-founder`, `/event-management`, `/corporate-training-services`, `/tours-destination-management`, `/business-auxiliary-services`, `/stall-set-ups-and-exhibitions`, `/man-power-and-artists-services`, `/event-highlights`, `/our-esteemed-partners`, `/blogs`, `/contact-us`, `/contact-us-2`) to their new canonical routes.
- **Sitemap & Robots:** Served dynamically at `/sitemap.xml` and `/robots.txt`.
- **Structured Data:** `Organization`, `LocalBusiness`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`, and `Article` JSON-LD embedded on corresponding routes.

---

## 5. Production Deployment Steps (Vercel / Node)
1. Run `npm ci`
2. Run `npm run lint && npm run build`
3. Start with `npm run start` or deploy directly to Vercel with `maagoi.com` custom domain & HTTPS enforced.
4. Submit `https://maagoi.com/sitemap.xml` in Google Search Console and verify legacy 301 redirects.
5. Run Lighthouse / PageSpeed Insights against the deployed production URL across Mobile (375px/390px) and Desktop (1440px) to confirm LCP < 2.5s, INP < 200ms, and CLS < 0.1.
