# Website2 mobile audit and implementation

Scope: AITSCCTV/website2 and https://aitscctv.github.io/website2/ only. Baseline: f02736e. The existing design, content, section order, three language routes and business integrations are retained.

## Requirement checklist

| Area | Finding and implementation | Validation |
| --- | --- | --- |
| Content parity | Retained all 12 page regions, seven service categories across five property filters, all 12 published project cases and both photos per case, process details, FAQs, contact information and existing approval placeholders. No content was removed to fit mobile. | Section inventory, all filters and project photos checked. |
| Navigation | Menu lacked viewport-height bounds and background/focus handling. Added scrollable height limits, background scroll lock, inert main/footer, keyboard focus containment, Escape return and resize cleanup. All three language links remain reachable in short landscape viewports. | Touch and keyboard tests at five widths; 844 × 390 landscape checks. |
| Typography and spacing | Increased mobile reading text, footer text, form labels and touch targets. Kept original typography, palette and dark/light transitions. Adapted narrow filters, phone links, process steps and footer columns. | Thai, English and Mandarin screenshots and bounds checks. |
| Tablet layout | Service image/list and engineering/video columns were cramped. These become full-width stacked layouts below 901px; project cards retain two columns on tablets and one on phones. | 768px screenshots; 1024/1440px desktop regressions. |
| Contact and quotation | Preserved safe-area-aware, equal-width LINE/quotation actions, existing Google Form, local email draft and PDF/image attachment flow. Improved input sizing, result readability and focus clearance around fixed bars. | Required validation, Unicode draft content, attachment download, stale-draft invalidation and invalid-file rejection. No messages submitted. |
| Dialogs | Added a programmatic legal-dialog title, viewport centering, scrolling and a sticky close control. Kept desktop LINE QR and direct mobile LINE handoff. | Automated accessibility checks and close-button reachability. |
| Services and motion | Expanded service details no longer disappear when the image advances. Added a localized slideshow pause control. Progress pauses when the showcase is offscreen, including while reading case studies. Preload only the next service image rather than all seven on entry. | Red progress, sequence/wrap, manual selection, pause/resume, reduced motion and offscreen behavior passed. |
| Existing design features | Preserved transparent/glass navigation, red underlines, reading progress, smooth scrolling, hidden right scrollbar, desktop brand cursor, continuous client logo loop without hover pause, framed video and camera entrance/session/language replay behavior. | Existing experience and entrance suites passed. |
| Performance | Camera source converted to lossless WebP with identical visible pixels. Client logos retain transparency, aspect ratio and visual height, with 208px-tall WebP assets suitable for the 52px desktop display at up to 4× pixel density. Originals retained. Hidden entrance and offscreen logos no longer load eagerly. | Fresh Chromium 390px/DPR 2 measurements below. |
| Overflow | Baseline and final scans found no horizontal overflow. Final scans also found no clipped text/control bounds. | All five widths in all three languages. |

## Testing and performance

- Production build and TypeScript checks passed.
- Browser screenshot inspection: every section at 320, 375, 390, 430 and 768px in Thai, English and Mandarin; desktop screenshots at 1440px and regression checks at 1024px.
- Functional suite: all 15 mobile language/width combinations passed. All service options and all 24 project photos were exercised at 390px in each language; every property filter and representative photo controls were tested at every width.
- Normal-motion suite: five widths, including camera entrance/completion, once-per-session behavior, service progress/pause, retained expanded text, offscreen pause, client-logo alignment and looping, keyboard containment, landscape navigation and reduced motion.
- Existing regression suites: all 21 language/width combinations passed, plus desktop LINE QR, Mandarin form copy, draft attachment contents, legal dialogs, video activation/close, progress animation, and entrance replay/failure fallbacks.
- Automated WCAG A/AA checks reported zero violations in the mobile functional cases, including legal dialogs. This is not a complete accessibility certification.
- Initial image response bytes with the entrance enabled: **1,915,314 → 363,038 (81.0% reduction)**.
- With reduced motion: **1,915,314 → 161,912 (91.5% reduction)**.
- After scrolling through all sections, image response bytes were **2,066,076 → 721,174** with normal motion. This is a controlled browsing sequence; additional service/project images load when selected. These are image bytes, not total page bytes, field performance or a Lighthouse score.

## Main files

- `rebrand/src/app/mobile.css`: mobile/tablet adaptations, dialogs and fixed-bar clearance; imported by all three language layouts.
- `rebrand/src/components/LandingPage.tsx`: menu/focus behavior, persistent service details, inline video and legal accessibility.
- `rebrand/src/components/ServiceVisual.tsx`: localized pause, next-image preload and showcase visibility.
- `rebrand/src/components/CameraEntrance.tsx`: lazy lossless WebP source.
- `rebrand/public/images/camera-entrance.webp` and `images/clients/client-*.webp`: optimized approved imagery.
- `rebrand/scripts/mobile-*.mjs`: screenshot, functional, motion and performance checks. Existing regression tests updated for lazy images and optimized filenames. Pages CI runs the new checks before deployment and uploads evidence.

## Reproduction and limits

From `rebrand`, run `npm ci`, `npm run build`, and `npm run preview`. Then run `npm run test:review`, `npm run test:experience`, and `npm run test:mobile`. For section screenshots set `REVIEW_ORIGIN=http://127.0.0.1:3102` and `REVIEW_PHASE=after`, then run `npm run test:mobile-visual`. Evidence is under ignored `qa/` and in the workflow artifact. Section-only captures suppress fixed page chrome to avoid screenshot stitching artifacts; viewport/menu captures include it.

No new business details, translations of existing content, projects or integrations were invented. Existing pending customer reviews and final legal/campaign approvals remain labeled. No SEO work was added.

Testing uses Chromium mobile emulation. Physical iOS/Android acceptance, third-party video playback, actual LINE app handoff and delivery through email/Google Form remain external acceptance checks. Local form tests do not send enquiries.
