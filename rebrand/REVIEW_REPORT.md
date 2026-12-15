## Latest review — service-row timers and client-logo normalization

- All eight client logos now use tightly cropped transparent artwork, at a shared 52px visible height on desktop and 44px on mobile, vertically centered in both copies of the continuous loop. Original badge artwork and transparent source images are preserved.
- Each current service row has a brand-red, left-to-right progress line. A single animation clock drives the fill, 4.5-second viewing interval and 350ms fade-out before moving to the next image/row. The incoming image fades in as its timer begins.
- All spaces, Home, Office, Building, Industrial and Schools cycle through their respective applicable service lists. Events contains only CCTV Rental, so it shows that image with a static complete indicator.
- Clicking a row now jumps to its image and restarts the timer, superseding the earlier selection-lock behavior. Any expanded details close when the slideshow moves on. Category changes reset to the first applicable service. Offscreen/hidden-tab time is excluded, and reduced motion stops autoplay/fades while preserving manual selection.
- Tests cover every category's progression and wrap, manual restart, offscreen pause, reduced-motion selection and synchronized progress. Existing TH/EN responsive and accessibility regression suites remain in the deployment workflow.

Earlier reports below are historical.

Latest logo sizing adjustment: CP PLUS and Hiview now share the same visible artwork height and vertical center, with natural proportional widths. Verified at 1440, 768, 390 and 320 pixels: equal heights/centers, preserved aspect ratios and no overflow; desktop screenshot inspected.

Validation for partner-logo replacement: production build passed; scripted checks at 1440, 390 and 320 pixels confirmed both images load, have equal display boxes, preserve aspect ratios and cause no horizontal overflow. Transparent alpha and desktop/mobile screenshots inspected.

Latest revision: replaced CP PLUS and Hiview typographic nameplates with actual official-brand logos. Both have transparent backgrounds and consistent responsive sizing; CP PLUS uses its official footer colorway with high-resolution corporate-download geometry. Sources and processing are documented in OFFICIAL_ASSETS.md.

## Latest review changes — service imagery and section cleanup

- Header CTA is Contact Us / ติดต่อเรา. Navigation hover/focus underlines use brand red. Removed the Smart Home image attribution caption from the hero; provenance remains documented.
- Seven newly generated service illustrations in `public/images/services/` replace the static service photo. All spaces cycles CCTV → Smart Home → Access Control → Network → Internet → Solar → CCTV Rental, every 4.5 seconds, with a 350 ms fade out and fade in. Opening a service holds its corresponding image; choosing All spaces resets the sequence. Property filters show an applicable service image. Reduced-motion preference disables automatic cycling and fades. Cycling suspends while offscreen or in a hidden tab.
- Standards section retains only the existing click-to-play YouTube video in a metallic border/frame; standalone installation photograph removed.
- Client heading is OUR CLIENTS / ลูกค้าของเรา. Removed the visible pause button and pending-badge copy. Logos still loop without hover pause, with reduced-motion and keyboard-focus pause support.
- Added locally generated SVG brand nameplates for CP PLUS and Hiview. These are typographic design treatments of the existing brand names, not official certification marks or claims of awards.

The user's latest request explicitly authorizes generated service imagery. These are illustrations, not customer project photographs. [SERVICE_IMAGE_PROMPTS.json](SERVICE_IMAGE_PROMPTS.json) records the built-in generation prompt set and final asset paths. The hero and project articles retain official-site imagery.

Remaining evidence requirements are unchanged: exact school CCTV/network and integrated Smart Home/Wi-Fi/CCTV project studies, approved customer testimonials and final legal/store details. No fabricated credentials, reviews or integrations were added.

Validation: build and type check passed. Full TH/EN review at 1440, 1024, 768, 390 and 320 pixels passed without overflow, broken images, runtime errors or detected accessibility violations. The full seven-image sequence, selected-image hold, single-open service accordion, red underline, Contact Us text, video frame, logo hover movement and focus pause passed. Desktop/mobile screenshots were visually inspected. Existing enquiry draft, attachment, video and language controls passed.

Earlier reports below are historical.

## Latest review changes — official assets and pointer refinement

- Reduced the AITS-derived cursor from 32×40 to 20×25 pixels. The dim is now a 96-pixel circle, centered 14 pixels below the pointer, using translucent brand red #C8102E.
- Centered desktop navigation independently of side actions; centered mobile menu labels; added hover/focus underlines. Transparent/glass header, progress and smooth anchors remain; no scroll snapping.
- Client logos continue on hover. Explicit pause/resume and reduced-motion preferences still work. Transparent logo variants remain.
- Replaced concept hero and hardware artwork with imagery published on the official AITSCCTV site. Used the largest published Smart Home variant (1066×1600), responsive crops and light Lanczos/unsharp-mask processing. The real CCTV installation photo (600×400) is lightly resampled/sharpened; this does not recover missing source detail.
- Added published Smart Device classroom and Smart Home articles alongside the existing event-rental project. These are labeled as articles/guides, not presented as evidence of the exact requested school CCTV/network or integrated Smart Home/Wi-Fi/CCTV projects.
- Company and service names remain aligned with the official website. Ambiguous client logo names have not been guessed.

Remaining: approved customer testimonials, evidence for the two exact project scopes above, partner badges/milestones, final legal copy and unconfirmed social/store destinations. Source site imagery is authorized for reuse by the user's latest instruction; Marketing still reviews composition and final selection.

Validation: production build passed; TH/EN at 1440, 1024, 768, 390 and 320 pixels had no overflow, broken images or runtime errors. Automated accessibility scans at desktop/mobile reported no violations. Enquiry draft/attachment validation and navigation/video/dialog regression checks passed. Desktop navigation centering and non-overlap additionally checked at 901, 1024 and 1440 pixels in both languages. Hover-loop, dim and underline assertions passed. All six official article destinations returned HTTP 200. Desktop/mobile screenshots visually reviewed.

Asset provenance: [OFFICIAL_ASSETS.md](OFFICIAL_ASSETS.md). Earlier descriptions below are historical.

# AITSCCTV landing page v2 — Marketing review

**Latest refinement:** Removed section snapping, hero parallax, scroll-driven image/text reveals and the animated metallic sweep at the user's request. Smooth anchor scrolling, header glass, reading progress, looping client logos and cursor treatment remain. The Seven Stars and Sultanate of Oman logos now use the repository's existing transparent PNG variants; intrinsic white badge artwork is preserved. Earlier motion descriptions below are historical.


## Visual and interaction revision

The subsequent user review overrides the initial long-form presentation. The hero is shortened in both languages; the original supporting paragraph and planning/process explanations are available on demand. All 12 sections, services and contact fields remain.

- Transparent fixed navigation becomes blurred glass after scrolling.
- Native proximity scroll snapping, smooth anchors, scroll-driven image reveals and a metallic closing-section sweep. Long sections remain freely scrollable.
- Reading progress directly below navigation; native right-side scrollbar hidden without disabling scrolling.
- Continuous client-logo loop with hover pause and an explicit pause/resume control.
- Custom cursor cropped from the official AITS logo, with a subtle noninteractive dim beneath the pointer. Touch devices use normal interaction; form fields keep standard editing cursors.
- Larger hardware showcase, more prominent hero framing, restrained brushed-metal surfaces and shorter visible copy. Concept imagery remains labeled.
- Reduced-motion mode disables snapping, parallax, reveals, cursor dim and logo movement.

Scripted interaction checks cover all these behaviors in addition to the responsive, accessibility and enquiry regression suite. New implementation files: `LandingExperience.tsx`, `experience.css`, `aits-cursor.png`, `security-showcase.webp` and `scripts/experience-test.mjs`. The original review results below document the initial delivery; the latest CI run contains current screenshots/results.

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
