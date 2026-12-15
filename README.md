# AITSCCTV landing page v2

Marketing review deployment: https://aitscctv.github.io/website2/
English: https://aitscctv.github.io/website2/en/

The active application is `rebrand/`, retaining the existing Next.js App Router, React, TypeScript and static-export architecture. The original root application remains available as legacy source; it is not deployed by the Pages workflow.

## Run and verify

```sh
cd rebrand
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:3102/website2/. In a second terminal:

```sh
cd rebrand
npx playwright install chromium
npm run test:review
node scripts/measure-review.mjs
```

The development server is available with `npm run dev` at http://127.0.0.1:3100/website2/.

## Review material

- [Requirement-by-requirement audit](rebrand/REQUIREMENTS_REVIEW.md)
- [Implementation and testing report](rebrand/REVIEW_REPORT.md)
- [Annotated desktop preview](rebrand/review-assets/annotated-1440.png)
- [Annotated mobile preview](rebrand/review-assets/annotated-390.png)

GitHub Actions builds, checks both languages at five widths and deploys `rebrand/out`. Repository Settings → Pages must use **GitHub Actions**. Each run stores screenshots and test evidence in the `landing-review-evidence` artifact.

The quotation form uses the user-approved review fallback: locally prepare an email draft, including an optional file, then let the visitor download/review/send it. It also links to the existing Google Form (Google authentication may be required), LINE and email. No CRM or automatic submission is configured. Missing approved imagery, testimonials, partner assets, legal policies and the Lazada URL are labeled. The review site remains noindex pending Marketing approval.
