# Phase 1: Complete Website Audit — Maagoi India (`https://maagoi.com/`)

**Audit Date:** December 2026  
**Target Domain:** `https://maagoi.com/`  
**Entity:** Maagoi India Pvt. Ltd. (Established 2012, Headquartered in Attapur, Hyderabad, Telangana)

---

## 1. Executive Summary

Maagoi India has a strong operational track record—**12+ years in business (since 2012)**, **4,500+ events delivered**, pan-India and Asian delivery alliances, and Fortune 500 / enterprise clients across IT, Pharma, FMCG, Energy, Banking, and Government. However, the current WordPress + Elementor website severely under-represents the company's scale and enterprise credibility.

---

## 2. Page-by-Page Inventory & Findings

| Existing URL | Page Title (Current) | Meta Description | H1 / Heading Issues | Status / Action |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Home - Maagoi india` | Missing (`undefined`) | **18 `<h1>` tags** (including `"01"`, `"02"`, `"recent events"`, and full paragraphs). Uses `<h2>` for entire testimonial quotes. | Redesign & map to `/` |
| `/company-overview/` | `Company Overview - Maagoi india` | Missing | Generic layout; strong copy buried in dense blocks | Consolidate into `/about` (301 redirect) |
| `/about-founder/` | `ABOUT FOUNDER - Maagoi india` | Missing | All-caps title; good founder bio (Arvind Kumar, Nandi Puraskaralu 2021) | Integrate into `/about` (301 redirect) |
| `/about-maagoi-india/` | Duplicate About URL | Missing | Duplicate of company overview | 301 redirect to `/about` |
| `/event-management/` | `Event Management - Maagoi india` | Missing | 3 `<h1>` tags; mixes social/weddings heavily with corporate | Map to `/services/corporate-events` (301 redirect) |
| `/corporate-training-services/` | `Corporate Training Services - Maagoi india` | Missing | **0 `<h1>` tags**; generic blog-style headings ("What is Corporate Training") | Map to `/services/corporate-training` (301 redirect) |
| `/tours-destination-management/` | `Tours & Destination Management - Maagoi india` | Missing | **0 `<h1>` and 0 `<h2>` tags** | Map to `/services/destination-management` (301 redirect) |
| `/business-auxiliary-services/` | `Business Auxiliary Services - Maagoi india` | Missing | **0 `<h1>` and 0 `<h2>` tags**; unformatted list of consumables | Map to `/services/business-auxiliary` (301 redirect) |
| `/stall-set-ups-and-exhibitions/` | `Stall Set ups and Exhibitions - Maagoi india` | Missing | **0 `<h1>` and 0 `<h2>` tags**; mixes carnival rides/balloons with exhibitions | Separate B2B exhibitions into `/services/mice-management` |
| `/man-power-and-artists-services/` | `Man Power and Artists Services - Maagoi india` | Missing | **0 `<h1>` and 0 `<h2>` tags**; mixes clowns/tattoo artists with corporate MCs | Integrate corporate talent/celebrity into `/services/corporate-events` |
| `/event-highlights/` | `Event Highlights - Maagoi india` | Missing | **0 `<h1>` tags**; raw 135-photo grid with no project context, filters, or captions | Redesign as filterable `/portfolio` (301 redirect) |
| `/our-esteemed-partners/` | `Our Esteemed Partners - Maagoi india` | Missing | 8 `<h1>` tags for industry verticals | Integrate into `/industries` (301 redirect) |
| `/blogs/` | `Blogs - Maagoi india` | Missing | Only 4 thin posts from August 2023 | Rebuild as MDX `/insights` hub |
| `/contact-us/` & `/contact-us-2/` | `Contact Us - Maagoi india` | Missing | Duplicate contact pages; basic form with minimal qualification fields | Map to `/contact` (301 redirect both) |
| `/cart/`, `/shop/`, `/checkout/`, `/my-account/`, `/paytr/`, `/subtr/`, `/response/`, `/thank-you/`, `/failed/`, `/submit-form/` | Various WooCommerce & payment gateway pages | Missing | **10+ non-public utility/WooCommerce pages indexed in XML sitemap** | Exclude from sitemap & `noindex` |

---

## 3. Critical Issues Identified

### A. Technical SEO & Crawlability
1. **Zero Meta Descriptions:** None of the audited pages have a `<meta name="description">`.
2. **Broken Heading Hierarchy:** Homepage has 18 `<h1>` tags; 5 core service pages have zero `<h1>` tags.
3. **Sitemap Pollution & HTTP/HTTPS Mismatch:** `robots.txt` points to `http://maagoi.com/sitemap.gz` (HTTP), while Yoast is at `/sitemap_index.xml`. WooCommerce (`/cart/`, `/shop/`, `/checkout/`) and payment callback URLs (`/paytr/`, `/subtr/`, `/failed/`) are exposed in `page-sitemap.xml`.
4. **Mixed Content:** Primary logo URL is served over `http://` (`http://maagoi.com/wp-content/uploads/2026/09/MAGOI_PVT-LTD_LOGO_03.png`).
5. **Brand Naming Inconsistency:** Page titles render `"Maagoi india"` (lowercase `i`).
6. **Duplicate Content:** Multiple URLs for the same intent (`/contact-us/` vs `/contact-us-2/`, `/company-overview/` vs `/about-maagoi-india/`, and 4 blog posts duplicating service page names).
7. **Missing Structured Data:** No `Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`, or `Article` JSON-LD schema.

### B. Brand Positioning & Content Gaps
1. **Diluted B2B Positioning:** Listing "Clowns", "Pony Ride", "Ice Gola", and "Tattoo Artist" alongside enterprise MICE and Fortune 500 corporate events undermines procurement confidence.
2. **Missing Dedicated MICE & Industries Pages:** Despite MICE and 8+ industry verticals (IT, Pharma, FMCG, Finance, Engineering, Oil & Gas, Telecom, Agri) being core strengths, there is no dedicated MICE Management page or Industry Solutions hub.
3. **Uncontextualized Portfolio:** `event-highlights` has 135+ real event photos, but zero event titles, locations, objectives, or category filters.

### C. UX, Mobile & Conversion Issues
1. **Heavy Elementor DOM & Slow Assets:** 243 KB+ HTML payload on homepage, unoptimized thumbnails (`400x284`), and third-party WordPress plugin bloat.
2. **Low-Intent Enquiry Form:** Contact form lacks corporate qualification fields (Event Type, Expected Attendees, Preferred Date, Location, Estimated Budget).
3. **No Mobile-App-Like Flow:** Desktop layout shrinks onto mobile without a sticky mobile enquiry bar, touch-friendly service drawers, or streamlined click-to-call / WhatsApp action bar.

---

## 4. What Must Be Preserved (Verified Assets)
- **Company Heritage:** Established in 2012; 12+ years of operation; 4,500+ events delivered.
- **Leadership:** Arvind Kumar (Founder & CEO; PGDM + MBA in International Business, Annamalai University; Nandi Puraskaralu 2021 awardee).
- **Verified Contact Details:**
  - Head Office: `#51 & 52, 4th Floor, United Arcade Commercial Complex, PV Express Way (Pillar No. 143), Attapur, Hyderabad - 500048, Telangana, India`
  - Phones: `+91 89781 66993`, `+91 92950 02371`, `+91 77801 46459`, `+91 77801 82875`
  - Emails: `arvind@maagoi.com`, `events@maagoi.com`, `eventmanager1@maagoi.com`
- **Core Capabilities:** Event Management, MICE, Corporate Training, Tours & Destination Management, Business Auxiliary Services (single-window procurement & consumables), Exhibitions & Stall Fabrication, and Corporate Talent/Celebrity Management.
- **Verified Client Testimonials:** 6 real client quotes from the existing homepage (preserving exact wording without fabricating attributions).
- **Authentic Event Photography:** 135+ genuine event photos from `maagoi.com/wp-content/uploads/`.
