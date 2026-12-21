# Website2 expansion plan

Scope: extend the active `rebrand/` application only. Existing root-level application and design-source archives are historical references, not deployment inputs. The landing-page body and its approved visuals remain intact; its header/footer navigation and completed project/service links become part of the shared site.

## Architecture audit

Next.js 16 App Router, React 19, TypeScript, static export, `/website2/` base path and trailing slashes. Three route-group layouts provide Thai, English and Simplified Chinese fonts and metadata. Active styles are landing.css, experience.css, revision.css, entrance.css and mobile.css. Main components include LandingPage, ServiceVisual, ProjectCases, EnquiryForm, CameraEntrance, LandingExperience and LineContactOptions. GitHub Actions builds rebrand/out, runs browser suites and publishes only the GitHub Pages review site.

Use centralized typed three-language content, statically generated nested routes, shared header/footer/conversion components and separate editorial templates. No framework migration, CMS, database, analytics or submission service. Keep preview noindex, correct canonical/hreflang relationships and a complete sitemap. Do not touch the official production website.

## Proposed sitemap

- `/`: existing landing page.
- `/services/`: overview; `/services/{cctv,smart-home,access-control,network,internet-telephone,solar,cctv-rental,integrated-security}/`.
- `/solutions/`: overview; `/solutions/{homes,offices-retail,education,buildings-hospitality,industrial}/`.
- `/projects/`: industry/service-filtered portfolio; `/projects/{project-id}/` for every reverified existing case.
- `/about/`, `/standards/`.
- `/resources/`, `/resources/articles/`, `/resources/articles/{article-id}/`, `/resources/videos/`, `/resources/faq/`, `/resources/warranty/`.
- `/contact/`, `/quote/`, `/careers/`.
- `/legal/privacy/`, `/legal/terms/`, `/legal/cookies/`: factual preview information and clearly identified approval status, never invented legal policies.
- Equivalent `/en/` and `/zh/` prefixes for every route; language links retain the current page.

## Content decisions

The supplied brief confirms contact, experience, warranty and annual maintenance foundations. The official About page confirms establishment in 2005 and an engineering/quality-control history; ranking counters and undocumented certifications will not be migrated. Security alarm offerings need a separate category. The 108 legacy project-category records include advice and promotions, so category membership alone is not treated as proof of a client project. Reverify and migrate all 12 approved existing case studies, with all documented photos and scope. Retain access to the complete official archive and inventory additional entries for review. Adapt relevant published guides, excluding obsolete prices, legal claims and unsupported performance guarantees. Careers will link to verified official recruitment channels without assuming old vacancies are still open.

## Execution

1. Capture source inventory and landing-page baselines.
2. Build shared navigation, route resolution and localized content contracts.
3. Implement services, industries, portfolio and reusable detail templates.
4. Complete company, resources, contact/quotation, careers and legal infrastructure.
5. Generate metadata, structured data, sitemap and explicit legacy migration map.
6. Verify all routes, images, language equivalents and interactions; inspect representative page types at 320/375/390/430/768/1440px; compare the landing body against the baseline.
7. Record measured performance, content approvals, deployment and maintenance instructions. Prepare a concrete review build before any publication approval decision.
