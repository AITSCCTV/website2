# Website2 deployment and maintenance

## Local review

```powershell
cd rebrand
npm ci
npm run typecheck
npm run build
npm run preview
```

Open `http://127.0.0.1:3102/website2/`, `/website2/en/` or `/website2/zh/`. Preview serves the actual static export, including direct nested-route requests. Development uses `npm run dev` on port 3100.

## Verification

```powershell
npx playwright install chromium
npm run test:review
npm run test:experience
npm run test:mobile
npm run test:fullsite
$env:REVIEW_ORIGIN='http://127.0.0.1:3102'
$env:REVIEW_PHASE='after'
npm run test:mobile-visual
```

`test:fullsite` requires Python 3 standard library only, then Playwright and axe already declared in the project. It verifies every exported route, local asset/link, metadata and language equivalent, then tests representative templates across requested widths. Screenshots and machine-readable results go to ignored `rebrand/qa/`. Tests prepare local drafts but do not send enquiries.

## Review deployment

Only the active `rebrand/` app is built. `.github/workflows/pages.yml` preserves GitHub Pages deployment from `rebrand/out`. It adds full-site tests to the existing regression gate and retains screenshot artifacts. The repository Pages source must remain GitHub Actions.

To publish verified changes to the existing website2 review deployment, commit with a project-specific message and push through the repository’s established workflow. A successful build is required before the Pages deployment job runs. Check the exact deployed revision, then smoke-test home, a nested service, an article, quotation, language switching and assets at the public base path.

Do not deploy the root legacy application, change the official domain, add credentials, enable indexing or introduce a form backend as part of this update. Rollback means redeploying the prior approved revision through the same workflow; do not delete source content.

## Production migration is a separate approval

The exported preview retains `noindex, follow`. Robots allows crawling so crawlers can see the noindex directive. Canonicals, alternate languages and sitemap point to the review deployment. `LEGACY_URL_MAP.csv` proposes eventual production destinations; it does **not** install HTTP 301 redirects. GitHub Pages cannot implement arbitrary server-side redirects. Review content equivalence, keep out-of-scope official URLs accessible and configure redirects on the eventual production host before changing canonical/indexing settings.

## Updating content

Use `DESIGN_AND_COMPONENTS.md` for ownership of source files and `CONTENT_APPROVALS.md` for remaining approvals. Keep real case photos separate from illustrations, record image provenance, and avoid inferring customer results from imagery. Confirm that service/project cross-links and all three translations remain complete after changes. Keep source archive URLs available until a verified replacement exists.
