# Website2 review refinements

## Implemented

- Desktop dropdowns open when hovering the full heading/arrow group. Their panels begin 10px below the scroll-progress line; an invisible pointer bridge makes movement into the panel continuous. Click, touch, keyboard, Escape and mobile-menu behavior remain available.
- Arrows sit directly beside heading text. Dropdown entries use 600 weight and a 3px brand-red underline limited to the text, rather than the entire row. Active navigation still identifies the current section.
- The header logo has subtle elevation and a restrained hover lift/shadow, with reduced-motion support.
- About’s client logos were present but some white lettering disappeared on the pale background. The section now uses the established dark palette and a centered, wrapping, equal-height logo layout. Official marks and the landing-page continuous logo loop are preserved.
- About’s four-part collage is displayed in full beside the copy on desktop and below it on mobile. Project and documentary service/industry hero images also use uncropped, contained frames rather than oversized background crops. Index thumbnails preserve their complete image frame.
- Contact and quotation service checkboxes now sit beside their labels in a vertical list. The complete row is clickable. An embedded Google Map sits between the headquarters address and the external Maps link, using the location query published on the company’s Contact page. External-service disclosures now describe the embedded map.
- Offices & Retail uses the existing 3840 × 2160 office illustration, replacing a tight portrait installation crop. It is explicitly marked as illustrative, not an actual completed project.
- The landing slideshow pause button is removed. Its automatic progress and category behavior remain. Keyboard focus pauses the image; reduced-motion and offscreen/document visibility behavior remain supported.
- Added `/blog/` and two local article pages in Thai, English and Simplified Chinese, linked through Resources and the footer. The site now has **153 localized pages**. The articles are concise adaptations of the company's latest publications, with original publication dates and source links:
  - 21 December 2026: [Wi-Fi 5 versus 5 GHz](https://aitscctv.com/studio-edu_20261221/).
  - 10 December 2026: [Selecting outdoor CCTV: IP, IK and installation position](https://aitscctv.com/studio-marketing_20261210/).

## Original image-quality limitation

**Follow-up:** The user subsequently approved dedicated local AI upscaling. See [the enhancement report](IMAGE_ENHANCEMENT.md) for the reviewed 2K masters and responsive delivery. The following describes the source limitations at the time of this earlier review.

The literal request that every original image be at least 2K is **not fully met**. The user confirmed that no higher-resolution source folder is available. A larger raster file alone does not restore original detail, and documentary project photos have not been generatively reconstructed.

Recovered the largest public originals for all 24 existing case photographs, replacing 800px derivatives with sources generally around 1478px; two portrait originals exceed 2K. Restored all seven approved service illustrations from their original 1536px files instead of the 1200px derivatives. The access-installation image now uses its 1478px original instead of the 768px derivative. About’s original collage is only 700 × 570. Many official logo masters are also below 2K; their existing small display sizes are retained.

The image-generation tool rejected an attempted enhancement of the rental illustration. No replacement was produced or used. The requested edit was to preserve the portable camera kit, tripod, graphite setting and crimson accents, improve material detail, keep all equipment in frame, and produce native 2K-or-greater output without text or invented project claims. The original illustration was retained.

See [the image audit](IMAGE_QUALITY_AUDIT.json) for stored dimensions, source dimensions where verified, file sizes and remaining exceptions. Responsive homepage derivatives may be below 2K even where a larger master exists. Those derivatives are intentional for loading performance; their original master is identified separately.

## Verification

- Production build and TypeScript checking.
- All 153 exported routes: HTTP, internal destinations, images, metadata and equivalent-language links.
- 72 targeted page/viewport checks: About, Contact, Blog and Offices & Retail in all three languages at 320, 375, 390, 430, 768 and 1440px. Includes dropdown hover clearance, pointer movement, mobile menu, checkbox alignment/selection, full collage framing, logo heights, Blog links/dates and office-image dimensions.
- Broader responsive and accessibility regression: eight affected templates, English at all five requested mobile widths plus desktop, Thai and Chinese at 390/768px.
- Existing desktop keyboard navigation, nested-route entrance and all-five-width motion/landscape checks. GitHub also passed all 220 established full-site responsive checks. The legacy underline assertion was updated to verify the new text-only 3px underline.
- Browser screenshots inspected for desktop/mobile collage, logos, contact layout, office hero and Blog. Google Maps rendered the company's office pin successfully in a real browser iframe.
- No enquiries sent. Quotation delivery remains the previously approved local draft, Google Form and LINE flow. No new CRM or credentials.

Automated evidence is written under `rebrand/qa/refinements`, `rebrand/qa/fullsite` and `rebrand/qa/mobile-motion` and uploaded by the review deployment workflow. Tests use Chromium emulation, not certification on physical devices.

## Files

Primary changes: `SiteHeader.tsx`, `SiteFooter.tsx`, `CorporatePage.tsx`, `ServiceVisual.tsx`, `corporate.css`, `content/blog.ts`, `content/shared.ts`, `content/site.ts`, `lib/site-routes.ts`, media provenance, project/service image assets, the refinement and motion tests, and the deployment test command. Existing static-export architecture, staging noindex and approved company/contact content remain in place.

Website2 is the review deployment. The official company website and other repositories are unchanged.
