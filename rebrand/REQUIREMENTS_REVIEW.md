Latest review supersedes prior photo-only service presentation: generated seven-service fade carousel, selected-service lock, Contact Us header CTA, red hover underlines, video-only standards frame, OUR CLIENTS heading and neutral brand nameplates. No visible logo pause button; keyboard focus and reduced-motion support remain. See REVIEW_REPORT.md.

Latest follow-up: see [REVIEW_REPORT.md](REVIEW_REPORT.md) and [OFFICIAL_ASSETS.md](OFFICIAL_ASSETS.md) for official-site imagery, article labels, smaller brand cursor/dim, centered navigation and uninterrupted logo hover behavior. Exact school CCTV/network and integrated home project evidence remains pending; related articles do not satisfy that evidence requirement.

# AITSCCTV landing page — requirements and implementation review

**Latest refinement:** Removed section snapping, hero parallax, scroll-driven image/text reveals and the animated metallic sweep at the user's request. Smooth anchor scrolling, header glass, reading progress, looping client logos and cursor treatment remain. The Seven Stars and Sultanate of Oman logos now use the repository's existing transparent PNG variants; intrinsic white badge artwork is preserved. Earlier motion descriptions below are historical.


**Subsequent user-directed refinement:** the user requested less visible copy, richer visuals, transparent/glass navigation, scroll-driven snapping, reading progress, no right scrollbar, looping logos and an AITS cursor with subtle dimming. These explicit changes supersede the original exact hero wording and static-logo/motion choices below. Required content remains accessible through short summaries and disclosures; section order and enquiry behavior are preserved.

Source of truth: `AITSCCTV_Landing_Page_Design_Requirements_v2_EN_TH.docx`, Marketing draft dated 15 December 2026. The document supplies design and content requirements; repository access and publication are authorized by the user's request. The user separately approved the existing Google Form plus an email-draft fallback for this review.

Baseline: `AITSCCTV/website` commit `918b033`, deployed at https://aitscctv.github.io/website/. The active Pages workflow builds `rebrand/`; the root application is an older implementation. The redesign retains Next.js App Router, React, TypeScript, static export and the existing Pages workflow. The original repository and deployment are unchanged.

Status: **Implemented** = implemented for review; **Pending** = missing approved material or integration; **Omitted** = optional and deliberately excluded.

| Requirement | Baseline finding | Final treatment / status |
|---|---|---|
| 01 — A.I.T.S. company identity and one-stop scope | Abbreviated brand and limited visible scope | Implemented: company name, one-stop positioning and seven categories |
| Lead generation as primary purpose | Consultation button opens a panel that links away | Implemented: always-visible quote route, inline form, direct LINE/call/email |
| Home, villa/condo, SME, office/building, industrial, schools/public sector, event audiences | Carousel covers Home / Office / Industrial; no Building filter | Implemented: seven property-filter states, including all spaces; Home covers residential properties |
| Bangkok and nationwide Thailand | Not prominent | Implemented in hero, service note, technicians and contact |
| 20+ years, clean installation, quality inspection, free assessment, registered technicians | Experience and inspection present; other proof scattered or absent | Implemented across hero, benefits, process and trust |
| 2-year cameras/recorders, 1-year service warranty | Not visible in compact landing | Implemented with precise equipment scope; product-specific conditions remain in quotation |
| Quote / free assessment CTAs, Explore Solutions / View Projects | Main CTA is only free assessment | Implemented; enquiry intent preselected by hero CTA |
| Quote, LINE/call and mobile engagement KPIs | No confirmed analytics integration | Functional conversion controls implemented; measurement integration pending, no tracking vendor invented |
| 02 — approved logo and brand marks | Existing supplied logo available | Reused logo without redrawing; brand phrases rendered as text. Final brand-pack clear-space specifications and partner artwork pending |
| #C8102E / #0D0F14 / #FFFFFF / #C8CFD8 / #94A3B8 / #272B33 / #E2E8F0 | Existing colors differ, bright red and blue-toned effects | Implemented as central CSS tokens; subdued neutral support shades for readable text |
| Modern bilingual sans, weights 400–700, tabular figures | Poppins / Kanit, light typography | Implemented self-hosted Inter + Noto Sans Thai, weights 400/500/600; tabular specs and phone |
| Luxury / innovative / young / pro | Full-width framing present; Matrix rain, auto slideshow and dense effects | Restrained full-bleed hero, editorial whitespace, metallic neutral surfaces and purposeful entrance/hover motion |
| Real projects/hardware; no stock passed off as evidence | Generated showcase images and source photographs coexist | Existing generated hero explicitly labeled concept placeholder; actual installation photograph/video reused; no generated project evidence |
| No clutter, neon conflicts, buried quote buttons | Quote form absent, some contact detail hidden in dialogs | Persistent red quote route; service disclosures; no autoplay, particle/canvas effects or unnecessary card grid |
| 03 — Tesla priority; Apple storytelling; Ubiquiti segmentation | Some showcase framing, incomplete journey | Full-bleed framing and dark/light rhythm; benefit-first copy; explicit property filters |
| Consultation before custom quotation; no self-serve checkout | Consultation link present | Retained; no checkout or invented packages/prices |
| 04.1 — sticky header with Services, Segments, Work, Standards, Contact, TH/EN, red quote CTA | Different navigation labels and actions | Implemented, including accessible mobile menu and language routes |
| 04.2 — hero, brand proposition, 20+, visual and quick actions | Different headline; video secondary CTA | Implemented exact Section 05 hero copy and two CTAs, plus LINE/call |
| 04.3 — problem/solution | Missing dedicated section | Implemented blurry cameras, cable interference and fragmented vendors |
| 04.4 — service overview | Services hidden behind disclosure; incomplete segmentation | Implemented seven required service categories, property filters, details and original service links |
| 04.5 — features/benefits | Partial, no complete warranty summary | Implemented experience, QC, planning, estimate, technicians, warranty |
| 04.6 — four-step process | Missing | Implemented exact four-step sequence |
| Optional app / camera / zoning demo | Approved app/diagram set unavailable | Omitted; existing real inspection video retained as evidence |
| 04.7 — trust/logos | Moving logo strip, no full trust summary | Implemented static source client logos, experience/technician/warranty text; CP PLUS/Hiview badge and milestone placeholders |
| 04.8 — projects/reviews | No distinct case studies or genuine review quotations on compact page | Existing event rental article/artwork reused. School CCTV+network and integrated home project slots labeled pending; inspection evidence linked; customer review slot pending |
| Optional pricing/packages | No verified campaign pricing | Omitted; free assessment and custom quotation emphasized |
| 04.9 — FAQ | Four generic questions | Implemented all five specified themes: fees, wired/wireless, network coexistence, warranty and maintenance |
| 04.10 — lead form and contact | No inline form | Implemented bilingual name*, phone*, email/LINE*, service, property, province, optional file and notes; required-field/file validation |
| 04.11 — closing CTA | No dedicated closing conversion section | Implemented separate final CTA after form |
| 04.12 — company/service/social/legal footer | Minimal footer; generic legal dialogs | Implemented company and original service/social links; explicit pending legal and Lazada slots; current year |
| Exact section order | Existing sequence differs significantly | Implemented and automatically asserted via 12 numbered section markers |
| Sticky mobile Call / LINE / Quote bar | Missing | Implemented with safe-area bottom spacing |
| Smooth anchors and filterable tabs | Anchors present, automatic property carousel | Implemented anchors and user-controlled property buttons with pressed state; reduced-motion support |
| 05 — exact bilingual headline/subheading | Different text | Implemented verbatim in both locales |
| Approved copy deck and shared media | No separate final deck supplied | Supporting bilingual copy drafted only from brief; Marketing final wording review remains |
| Campaign offer and technical spec sheets | Not supplied in brief | Pending; no prices, promotional claims or technical specs fabricated |
| CRM/inbox submission | No confirmed endpoint/credentials | Pending direct submission. User-approved fallback generates an `.eml` draft with optional attachment, plus email-app/Google Form/LINE alternatives. Nothing is auto-sent |
| Optional floor plan/photo | Not available inline | Implemented local PDF/JPG/PNG/WebP selection, 10 MB limit and attachment inside downloaded draft; no fake upload status |
| Exact telephone ext. 100, LINE @aitscctv, email and Bangkok HQ | Inconsistent short LINE links; HQ/contact not visible | Implemented canonical LINE ID link and tel extension; existing source HQ address reused |
| SEO title and description | Different title, client-only language switching | Implemented brief-based localized metadata, server-rendered language pages, canonical/hreflang/Open Graph and sitemap |
| Thai/English support | Client state/query preference; same initial page | Separate pre-rendered TH and EN pages; full landing UI, labels, FAQ, errors and status copy. Legacy external Thai services and Thai video are labeled |
| Mobile collapsible content and compressed imagery | Disclosures exist; large generated artwork | Native service/FAQ disclosures, responsive compressed WebP hero, lazy secondary images, self-hosted fonts |
| 06 — keep one-stop scope, experience, QC, warranty/contact | Only a subset visible | Implemented throughout the required ordered structure |
| Annotated screenshots | No v2 requirement annotations | Before/after screenshots and annotated desktop/mobile review sheets included in review assets |
| Accurate branding / working form / evidence / responsive speed | Form/evidence gaps | Working user-approved draft flow; authentic evidence reused; remaining final assets clearly pending; technical results in REVIEW_REPORT.md |
| Consolidated Marketing approval | Final design not reviewed | Ready for Marketing Lead, Sales/Service Ops Lead and Managing Director consolidated review; no claim of final approval |

## Decisions and boundaries

- Marketing's explicit order, colors, copy, real contact details and labeled placeholders override generic design-skill suggestions, including arbitrary palette selection and rigid one-screen section heights.
- The hero reuses existing concept artwork only as a labeled review placeholder; final authentic project imagery is still required. No customer claim is inferred from it.
- Source client logos remain as supplied. Their exact organization names and current permissions should be reconciled with the approved brand pack; accessible labels intentionally avoid guessing identities.
- Optional demos and fixed-price packages are omitted. The real inspection video is click-to-load and retains Thai audio, clearly labeled on the English page.
- The preview remains `noindex,follow` to avoid publishing a duplicate business landing page before approval. Robots allow crawling so the noindex directive can be read. Canonicals and hreflang point to the requested preview URL.
- No CRM, analytics vendor, credentials, campaign terms, testimonial, star rating or service response SLA is invented.
- Contact inputs/files remain local until the visitor chooses to send via their own email app or an external channel. The Google Form is retained as requested but currently requires authentication; the page warns of this.
- Old application files remain in the repository for history/reversibility. The active `rebrand` route imports only the new landing page and stylesheet; old Matrix effects and generic legal copy are not rendered.

## Asset provenance

| Used asset | Provenance / treatment |
|---|---|
| `aits-logo-review.webp` | Lossless resized derivative of existing approved transparent logo; identity preserved |
| `hero-review.webp`, `hero-review-mobile.webp` | Optimized derivatives of existing `hero-aits-building.webp`; explicitly labeled concept placeholder |
| `installation-team.webp` | Existing real installation gallery image `remote-b9333ee73a27f00c-card-768.webp`; original source https://aitscctv.com/wp-content/uploads/2023/05/1-1.jpg |
| `images/source/installation-video.webp` and video `hw9GWGKO_yU` | Existing installation evidence, retained without new claims |
| Client-logo source files | Existing site's client strip, static rather than animated; final names/usage confirmation pending |
| `images/source/6009f6dd777a63d2.webp` | Existing event rental article artwork; Thai text retained and described in English alt text |

## Marketing material still needed

1. Final brand pack: logo clear-space rules, CP PLUS/Hiview badges and approved milestone wording.
2. Authentic full-width hero photograph; school CCTV/network and integrated smart-home/Wi-Fi/CCTV case-study assets and approved descriptions.
3. Approved customer review quotations, names and publication permissions.
4. Final policy/terms/legal copy, verified Lazada store URL, campaign offer and technical spec sheets.
5. Approved form submission/upload endpoint or inbox integration for direct delivery; authenticated Google Form availability confirmation.
6. English equivalents/subtitles for retained Thai media if full media localization is required.
