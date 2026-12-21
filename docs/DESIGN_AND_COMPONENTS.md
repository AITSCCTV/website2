# Design and component guide

The existing landing page remains the visual reference. Its main sections, imagery, typography, slideshow, client loop, camera entrance, cursor treatment and quotation behavior are retained. Header/footer navigation now serves the complete site; finished project/service links resolve internally.

## Design system

Use the existing variables from `rebrand/src/app/landing.css`: crimson `--red` #C8102E, dark `--black` #0D0F14, graphite `--gunmetal` #272B33, silver `--silver` #C8CFD8, chrome `--chrome` #E2E8F0 and white. New editorial backgrounds also use off-white #F9FAFB. Inter and Noto Sans Thai remain self-hosted; Simplified Chinese uses the existing native font fallbacks.

`corporate.css` adds shared navigation and scopes page layouts under `.corporate-main`. It does not restyle homepage sections. New pages use photographic or restrained dark heroes, asymmetric text/image rows, thin dividers, rectangular CTAs and generous responsive spacing. There are no decorative dashboard cards or new animation systems.

Desktop section spacing is 110px where appropriate; mobile spacing scales to 54px. Headings use `clamp`, grid tracks use `minmax(0, ...)`, filters wrap/stack, and touch controls are generally 48px or larger. Galleries retain entire photos with `object-fit:contain`; editorial thumbnails use intentional cover crops. Reduced-motion behavior comes from the established shared styles and entrance component.

## Components

| Component | Responsibility |
| --- | --- |
| SiteHeader | Shared glass header, current-page links, keyboard/touch dropdowns, bounded mobile navigation, focus/scroll management and equivalent-page language links |
| SiteFooter | Internal discovery, approved external channels, technician login and marketplace destinations |
| CorporateShell | Existing camera entrance, reading progress, LINE options and persistent mobile contact actions |
| CorporatePage | Server-rendered page-specific service, industry, project, company, article, contact and legal templates |
| Portfolio | Combined industry/service filtering, counts and useful empty state |
| CaseGallery | Two-photo project selection with accessible pressed states and contained images |
| VideoLibrary | Verified selectable videos; no third-party connection until play; stop control removes the iframe |
| EnquiryForm | Existing validated local draft/attachment flow; optional service checkboxes on dedicated quotation/contact pages |

## Content and routing

- `src/content/shared.ts`: lightweight localized UI labels and language/path helpers.
- `src/content/catalog.ts`: navigation titles, industry/service identifiers and verified portfolio classifications.
- `src/content/site.ts`: server-rendered service/industry descriptions, workflow and warranty foundation. Full descriptions stay out of the navigation client bundle.
- `src/content/project-details.ts`: source-derived project requirement, installation and published-result summaries.
- `src/locales/projects.json`: existing case identity, title, summary, source URL and photo references.
- `src/content/articles.ts`, `videos.ts`: curated resources in all three languages.
- `src/lib/landing.ts`: established contact destinations and original homepage content.
- `src/lib/site-routes.ts`: route registry, localized metadata, canonical/hreflang and structured data.
- Three `[...slug]/page.tsx` files: static params and route resolution within the existing language groups. No new router or framework.

Add content with all three `Copy` fields, a source and approved assets. Add its route through the registry, then rebuild and run the route/functional suites. Never add a route link without an exported destination. Preserve `/website2/` and trailing slashes. The homepage retains its established localization resource; new copy uses explicit typed three-language records rather than a fallback translation.
