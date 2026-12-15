# AITSCCTV landing page v2 — Marketing review

Implemented in the existing `rebrand/` Next.js application, based on Marketing's bilingual requirements dated 15 December 2026. Target: https://aitscctv.github.io/website2/ and `/website2/en/`.

## Implemented

- All 12 required sections in the specified order, exact Thai/English hero copy, full service scope, property filters, warranty and inspection evidence, four-step workflow, FAQs and closing CTA.
- Red/obsidian/white/titanium palette, self-hosted Inter/Noto Sans Thai, full-width showcase framing, dark/light transitions, responsive layouts and reduced-motion-aware animation.
- Sticky navigation, mobile Call/LINE/Quote bar, canonical LINE contact, phone extension, email, HQ details and existing service/social/resource links.
- Complete bilingual enquiry fields with native validation, optional local attachment and the **user-approved email-draft fallback**. Draft download includes the selected file; visitors must review and send it. The existing Google Form is retained with an authentication notice. No CRM or automatic delivery is claimed.
- Separate server-rendered language routes, localized title/description/Open Graph, canonical/hreflang, sitemap and review-stage noindex.
- Requirement-by-requirement audit, asset provenance, annotated screenshots and repeatable automated checks in CI.

## Pending approved material

Authentic hero and two project case-study asset sets; customer review quotations/permissions; partner badges/milestones and final brand pack; final legal/privacy/terms wording; Lazada store URL; campaign offer and technical spec sheets. These gaps are visible placeholders. The optional demo and fixed-price package sections are omitted.

Direct CRM/inbox submission remains pending an approved integration. Google Form access currently requires authentication. The draft flow is fully local and was tested without sending email or third-party submissions. Thai source video/artwork are identified; English media equivalents remain pending.

## Decisions

The live site's active Next.js/static-export architecture is retained. No changes were made to the original `website` repository. Existing concept hero art is clearly labeled as a placeholder; real installation evidence is reused separately. Partner/customer identities and testimonials are not inferred. Motion is limited to a short entrance and hover transitions; automatic slideshows and Matrix effects are not loaded. The preview stays noindex until final approval.

## Validation

| Check | Result |
|---|---|
| Production static export / TypeScript | Passed; TH, EN, sitemap and robots generated |
| Responsive matrix | TH + EN at 1440, 1024, 768, 390 and 320 px; 12-section order, single H1, images, anchors, filters, service/FAQ disclosures and mobile menu passed |
| Overflow / browser errors / missing local assets | None in the tested matrix |
| Accessibility | Axe WCAG 2 A/AA + WCAG 2.1 AA automated scans at 1440 and 390 px in both languages: zero reported violations; not a substitute for a complete human accessibility audit |
| Enquiry | Required-field validation; assessment intent; valid MIME attachment; invalid file rejection; draft reset after editing; no false sent confirmation |
| Downloaded email | UTF-8 Thai body and attachment bytes decoded and matched; `.eml` includes recipient and `X-Unsent: 1` |
| Other interactions | TH/EN routes, legal dialog/Escape, click-to-load inspection video/close passed |
| SEO | Static language attribute, descriptions, hreflang, Open Graph and `/website2` paths checked |
| External links sampled | Main service, portfolio and both event-article language URLs return HTTP 200; LINE resolves to the correct ID. Google Form requires authentication (HTTP 401 when unauthenticated) |
| Visual inspection | Desktop full-page overview, TH/EN desktop/mobile heroes and readable mobile content/FAQ/form/footer screenshots reviewed |
| Local performance observation | Desktop LCP 372 ms, CLS 0.006, 829 KB initial transfer; mobile LCP 252 ms, CLS 0.011, 726 KB. Unthrottled local Chromium observations, not real-world CWV or Lighthouse scores |
| General design-skill gate | `GATE: OFF (no build active)` in application directory. No pass claimed. Task-specific browser, accessibility and functional checks above are the validation evidence |

The logo derivative is lossless, sized for its actual display. Desktop/mobile hero files are approximately 167 KB / 64 KB. Secondary images and the inspection video are lazy or click loaded. No analytics or third-party embed loads on the initial landing view.

## Files changed

- `src/components/LandingPage.tsx`, `EnquiryForm.tsx`: ordered landing content and functional enquiry flow.
- `src/lib/landing.ts`, `src/locales/landing-assets.json`: shared bilingual content/constants and reduced asset manifest.
- `src/app/landing.css`: responsive brand system and motion.
- `src/app/(thai)/*`, `src/app/(english)/*`: language-specific root layouts and metadata; replace previous single root page/layout.
- `src/app/sitemap.ts`, `robots.ts`: metadata routes.
- `public/images/*-review.webp`, `hero-review-mobile.webp`, `installation-team.webp`: optimized reused imagery.
- `next.config.ts`, `package.json`, lockfile: `/website2` base path, fonts and QA tooling.
- `scripts/serve-review.mjs`, `review-test.mjs`, `measure-review.mjs`: reproducible local preview and checks.
- `.github/workflows/pages.yml`: build, browser checks, evidence artifact and Pages deployment.
- Root `README.md`, `REQUIREMENTS_REVIEW.md`, this report and `review-assets/`: handoff and review evidence.

Detailed machine-readable results and full screenshots are generated in ignored `qa/`; selected annotated review images are versioned in `review-assets/`. GitHub Actions also uploads the full evidence artifact.
