# AITSCCTV website2

Multilingual corporate website for Marketing review: https://aitscctv.github.io/website2/

Thai is the primary language; English uses `/en/` and Simplified Chinese `/zh/`. The full-site expansion contains 48 destinations in each language, including the preserved landing page.

The active application is `rebrand/`, using the existing Next.js App Router, React, TypeScript and static export. Root-level legacy application files remain reference material and are not deployed.

## Run locally

```sh
cd rebrand
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:3102/website2/. Development uses `npm run dev` on port 3100. Nested routes are statically exported under `/website2/` with trailing slashes.

## Review and maintenance

- [Implementation report](docs/FULL_SITE_REPORT.md)
- [Final sitemap](docs/SITEMAP.md)
- [Design system and component guide](docs/DESIGN_AND_COMPONENTS.md)
- [Content inventory](docs/CONTENT_INVENTORY.csv)
- [Content and approval checklist](docs/CONTENT_APPROVALS.md)
- [Proposed legacy URL migration map](docs/LEGACY_URL_MAP.csv)
- [Deployment and maintenance](docs/DEPLOYMENT_AND_MAINTENANCE.md)
- [Initial implementation plan](docs/FULL_SITE_PLAN.md)

Run `npm run test:review`, `npm run test:experience`, `npm run test:mobile` and `npm run test:fullsite` from `rebrand/` while the preview server is running. Playwright Chromium is required. The full-route checker uses Python 3 standard library. Evidence is written to ignored `rebrand/qa/` and retained by GitHub Actions.

The quotation flow prepares a local email draft with an optional attachment. Visitors review and send it themselves, or use the existing Google Form or LINE. No CRM, database, analytics provider or automatic submission is configured. Legal routes clearly identify pending company approval. The review deployment remains noindex.

## Historical landing-page material

- [Original requirements audit](rebrand/REQUIREMENTS_REVIEW.md)
- [Original implementation report](rebrand/REVIEW_REPORT.md)

Historical reports describe their respective revisions; use the current full-site report and approval checklist for this expansion.
