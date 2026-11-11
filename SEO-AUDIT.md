# SEO audit

Date: 2026-11-11

## Scope and findings

- Astro with the Vercel adapter, shared page components and DE/EN/FR routes.
- No applicable AGENTS.md found in this project.
- Public homepage retrieval returned HTTP 403; local source and generated HTML are the audit basis.
- Homepage intent: sell a truck / commercial vehicle to WAW. Existing H1 retained.
- Services: purchase categories; vehicles: identify eligible vehicle types; process: sale steps; contact: submit an inquiry; locations: regional purchase areas.
- No actual inventory, vehicle offers or prices found. No purchase/inventory page created.
- Existing canonicals, hreflang, FAQ and breadcrumb schemas, redirect aliases and filtered sitemap retained.
- Generic city pages already have noindex and are excluded from the sitemap. No new location pages created.
- Business address remains Talkau; the separate registered office in Hamburg is not presented as a new purchase branch.

## Implemented

- More specific German homepage title and description for truck purchase intent and used vehicles.
- Canonical and Open Graph URL now share a normalized absolute URL, with a same-domain path fallback.
- Social metadata now includes site name and language locale.
- Preview builds carry a noindex meta tag for static HTML; server responses also receive an X-Robots-Tag.
- Removed unsupported priceRange from the business schema; added the existing tractor-unit purchase service.
- Service catalog coverage now agrees with the existing worldwide coverage in company data.
- Updated form guidance and shared FAQs to agree with required email validation in all languages.
- Compact forms now include required email instead of rejecting submissions with no visible way to enter it.
- Generated HTML checks cover unique nonempty titles/descriptions and matching Open Graph titles.
- Existing generated-form check now expects the required email field.

## External follow-up

- Search Console: submit sitemap, inspect important canonical URLs, monitor indexing and actual queries after crawling.
- Confirm host and HTTPS redirects in the deployed domain configuration. No domain or deployment settings changed.
- Google Business Profile: confirm actual business location, contact details, hours and linked website.
- Company review: verify existing worldwide coverage, opening hours and legal details against business records.
- No review ratings, inventory, prices, guarantees or new business locations invented.
- Actual mobile Core Web Vitals require field data or production measurement; no scores claimed here.
- Google selects SERP titles and rankings independently of these changes.
