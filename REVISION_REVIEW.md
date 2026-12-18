# Landing page revision review

Source: `AITSCCTV_Revision_Requirements_SEO_Completed.docx`, with the user's subsequent clarifications. Scope is the website2 landing page only. SEO work is deferred. Existing approved design behavior remains in place unless this revision explicitly changes it.

| Requirement | Implementation / decision |
| --- | --- |
| 01 Persistent LINE | Confirmed @aitscctv URL; fixed desktop action; accessible QR dialog with direct link; two equal mobile actions at 56px plus device safe-area inset. All desktop LINE links open the dialog; mobile links open the confirmed LINE URL. No analytics added. |
| 02 Fewer quotation CTAs | Hero, compact desktop header and closing band, plus mobile sticky action, scroll to #quote-form. Individual service CTAs now link to service details. |
| 02 Quotation flow | Three required fields: name, phone/LINE ID, property segment. Optional requirement/location and existing floor-plan attachment preserved. Existing Google Form and local email-draft flow to info@aitscctv.com retained by explicit approval. No server submission or claim that a request was received; no unconfirmed response-time promise. |
| 03 Cleaner hero | Real official-site installation photo enhanced to 2560×1440, responsive 1280px version, 800×1200 mobile crop and JPEG fallback. WebP sizes approximately 160 KB desktop and 51 KB mobile. Preload and high fetch priority. Left-aligned headline, brief value proposition, quotation button and LINE text link. Height 85svh with 780px desktop maximum. |
| 04 Five segments | Home → Office & Retail → School & Education → Building & Condo → Industrial & Warehouse. Existing service-image fades and timed red progress rows retained for each segment. |
| 04 Actual case studies | 12 published installations: 3 Home, 2 Office/Retail, 2 Education, 3 Building, 2 Industrial. Two real photos each, localized titles/facts/summaries, photo controls and links to existing official Thai project articles. No new project pages or fabricated work. |
| 05 Simplified Chinese | Dedicated /zh/ route with zh-Hans; Chinese navigation, sections, service descriptions, case studies, form labels, validation/error/draft messages, footer and existing legal placeholders. Native language labels ไทย / EN / 中文, desktop header and mobile menu. Thai remains default. No translation overlay or forced redirect. |
| Approved existing behavior | Twelve-section order; transparent/glass header; centered navigation and red hover underline; scroll reading indicator; smooth anchors without scroll snapping; small brand cursor and dim; continuous transparent logo loop and equal visual heights; official partner logos; framed YouTube video; reduced-motion support. |

## Sources and asset handling

- Hero source: https://aitscctv.com/wp-content/uploads/2023/05/5-1.jpg. User authorized image selection and enhancement. The hero is an AI-enhanced derivative, not an untouched documentary photo. Project evidence photos remain real site images, only resized/compressed for delivery.
- Per-project source URLs, original photo URLs and three-language copy: `rebrand/src/locales/projects.json`. All project facts were checked against the official articles. Locations and equipment counts appear only where published; unpublished values are omitted.
- LINE QR is reproducible with `node scripts/generate-line-qr.mjs` in `rebrand/`.
- Existing verified Lazada shop now links directly from the footer.

## Outstanding approvals and deliberately deferred work

- Marketing's consolidated visual/content approval remains outstanding. Chinese copy is complete and not labeled as a draft; independent native-speaker review has not been obtained and must not be represented as completed.
- Customer reviews and final corporate privacy/service policies still require approved content. Existing clearly labeled placeholders remain, with Chinese equivalents. No customer quotes or legal terms were invented.
- Additional project locations/counts can be added only if Operations confirms them. No placeholders were filled with guesses.
- CRM/server submission, named sales owner and guaranteed response SLA are not configured. The explicitly approved Google Form/email-draft fallback is functional.
- SEO metadata expansion, reciprocal language SEO tags, sitemap updates, structured data, GA4/Search Console, custom-domain migration and redirects are deferred. Existing review noindex behavior is preserved.
- Official project articles remain in Thai and are labeled accordingly; translating or migrating those pages is outside the agreed landing-page scope.

## Changed files

- `rebrand/src/components/LandingPage.tsx`, `EnquiryForm.tsx`, `ServiceVisual.tsx`: revised composition, segments, translation and contact/quotation flow.
- New `LineContactOptions.tsx` and `ProjectCases.tsx`: QR dialog and verified case-study display.
- `rebrand/src/lib/landing.ts`, new `i18n.ts`, `src/locales/zh.json` and `projects.json`: localized copy and source-backed project data.
- New Chinese app route/layout, existing Thai/English layouts, and `src/app/revision.css`: language routing, responsive styles and hero preload.
- `rebrand/public/images/installation-hero-*`, fallback JPEG, `aits-line-qr.svg`, and 24 project WebP photos.
- Test scripts, QR generation script and package manifests.

## Validation

Production static build and TypeScript checks; three languages at 1440, 1024, 768, 390 and 320px; twelve-section order, image loading, overflow and runtime errors; automated WCAG A/AA checks at desktop and mobile; desktop QR dialog accessibility and keyboard dismissal; rendered QR decoded back to the exact confirmed LINE URL; project switching and photos; required fields, attachment MIME validation, local .eml creation and stale-draft clearing; language routes and mobile menu; video loading; preserved animation/cursor/navigation behavior and reduced motion. No real enquiry was sent during tests.

Screenshots and machine-readable results are generated under `rebrand/qa/` (local, ignored by Git) and uploaded as the deployment workflow's review-evidence artifact. Desktop/mobile hero, project and QR screenshots were visually inspected. Automated accessibility checks supplement, but do not replace, human accessibility review.

## Camera entrance revision

- User-supplied CCTV image is used unchanged in `rebrand/public/images/camera-entrance.png`. CSS masks separate its infrared ring from the stationary lens; no generated replacement artwork is used.
- Revised 4.6-second sequence: camera-only red infrared spin-up and zoom. As the ring passes the viewport, a single warm-white/red lens glare covers the screen; the camera switches away beneath the fully opaque glare, which clears over approximately one second to the full-size website. The page itself never scales or fades. The miniature page inside the lens is removed. No sound or repeated flashing.
- First visit plays once per browser-tab session; ordinary refreshes do not repeat it. Every language change replays it, including switching back to a previously visited language. Session storage tracks the last language. Deep links go directly to their destination.
- Visible Skip intro button removed as requested. Escape remains available; reduced-motion visitors bypass the effect. The page remains accessible without JavaScript. A 7.5-second fail-safe releases the overlay and interaction lock if initialization fails.
- Dedicated checks cover duration, camera-only start, full-size/fully opaque page throughout, fully covering glare at the camera switch, final glare clearing, absence of visible skip controls, repeat language transitions, refresh suppression, mobile, Escape, reduced motion, image failure and no-JavaScript access. Existing site content and contact flows are preserved.
