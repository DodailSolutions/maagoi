# Payload CMS v3 Integration Plan — Maagoi India

## 1. Architecture Overview
- **CMS:** Payload CMS v3 (`payload`, `@payloadcms/next`, `@payloadcms/richtext-lexical`)
- **Admin Dashboard Route:** `src/app/(payload)/admin/[[...segments]]/page.tsx` -> `/admin`
- **REST & GraphQL APIs:** `src/app/(payload)/api/[...slug]/route.ts`
- **Frontend Route Group:** `src/app/(frontend)/...` (keeping clean separation between Payload Admin UI and Maagoi's custom frontend layout)
- **Live Sync:** `revalidatePath` / `revalidateTag` hooks on every Payload `afterChange` so edits in `/admin` reflect immediately on the live site.

---

## 2. Globals (Site-Wide & Single-Page Controls)

| Global Slug | What You Can Edit in `/admin` |
| :--- | :--- |
| `site-settings` | Brand logo, favicon, company legal name, established year, phone numbers, WhatsApp URL, emails, Attapur HQ address, social links, GA4/GTM IDs |
| `header` | Top utility bar toggles/text, navigation links (labels, URLs, order), Services mega-menu items, and primary CTA button (`Get a Proposal`) |
| `footer` | Pre-footer navy CTA band (heading, subtitle, 4 icon links, CTA button), Quick Links column, Services column, Contact block, copyright text |
| `homepage` | Hero slides (image, caption, alt), hero headline/subtitle/CTAs, 4-column stats bar, Services grid, About carousel slides & badges, Event Highlights strip, Corporate Training 6-card section, Testimonials, and FAQ |
| `about-page` | Company story, Vision, Mission, Founder Arvind Kumar bio & Nandi Puraskaralu 2021 recognition, Core Values, Geographic Coverage, About event carousel |
| `hyderabad-page` | Hyderabad hero, corridor cards (HITEC City, Gachibowli, Genome Valley, Shamirpet), local service checklist, SEO metadata |

---

## 3. Collections (Repeatable & Dynamic Content)

| Collection Slug | Purpose & Fields |
| :--- | :--- |
| `users` | Admin & editor accounts with role-based access |
| `media` | Centralized image/asset library (`public/media` or S3/R2) with alt text and automatic responsive sizes |
| `services` | 5 core service pillars (`/services/*`) — title, slug, code, hero image, deliverables, corporate assurance outcomes, program architecture highlights, SEO tab |
| `portfolio` | Filterable projects (`/portfolio`) — title, category (`Corporate Events`, `Conferences`, `Award Ceremonies`, `Product Launches`, `Dealer Meets`, `Team Outings`, `Destination Events`), location, scale note, image, objective, execution checklist |
| `industries` | 9 industry verticals (`/industries`) — name, slug, summary, typical programs, compliance focus |
| `insights` | Rich-text blog/guides (`/insights/[slug]`) — title, slug, category, cover image, Lexical rich-text body, read time, published date, related service link, SEO tab |
| `enquiries` | Stores every `POST /api/enquiry` submission (`MG-...` reference ID, contact info, event type, attendees, date, location, budget, requirements, status) directly inside `/admin` |

---

## 4. Implementation Phases
1. **Install & Bootstrap:** Install `payload`, `@payloadcms/next`, `@payloadcms/richtext-lexical`, and chosen DB adapter (`@payloadcms/db-sqlite` / `@payloadcms/db-postgres` / `@payloadcms/db-mongodb`), wrap `next.config.ts` with `withPayload()`, and set up `src/app/(payload)/` + `src/app/(frontend)/`.
2. **Define Schemas & Seed Data:** Build all Globals and Collections above, plus an automated seed script migrating all existing `src/data/*.ts`, `public/images/*`, and `src/content/insights/*.mdx` into Payload so nothing is lost.
3. **Wire Frontend Components:** Replace static imports in `Header`, `Footer`, `page.tsx`, `about`, `services/*`, `portfolio`, `industries`, `hyderabad`, `insights/*`, and `/api/enquiry` with cached Payload Local API queries (`getPayload`) + `afterChange` revalidation hooks.
4. **Verify & Test:** Test editing Header, Footer, Homepage sections, and submitting an Enquiry into `/admin`, then run `npm run lint`, `npm run build`, and live browser checks.
