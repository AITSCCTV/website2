# Company content update

Scope: website2, Thai / English / Simplified Chinese. Source: the four-file asit content pack supplied by the owner. The owner explicitly approved the supplied legal wording and case-study additions for publication in this conversation.

Only public language cells enter the application. The original evidence and unresolved-question files remain in the supplied local folder; private correspondence, contract examples, personnel details and internal approval notes are not copied into the public repository or website.

| Content | Implementation |
| --- | --- |
| WAR-01–04 | Project-specific equipment/installation warranty wording; fault assessment, contact preparation and annual/per-visit after-sales guidance. Replaces conflicting blanket durations across landing, FAQ and service pages. |
| SRV-01 | Conditional site-assessment guidance across consultation, process and FAQ. Quote buttons use “Request a Quote”; no unverified universal free visit or quotation promise. |
| CON-01 | Existing contact details and destinations retained. |
| FORM-01–02 | Local email-draft instructions, manual attachment explanation and expandable help. Existing Google Form, LINE and email flow retained; no backend integration. |
| PRIV-01–02, COOKIE-01–02, TERMS-01 | Supplied, owner-approved factual wording. No invented retention policy, policy effective date, designated privacy officer or expanded contractual clauses. |
| RENT-01, JOB-01 | Rental enquiry requirements and general careers enquiry; no new prices or vacancies. |
| HIST-01–02 | Concise introduction and documented 2024 Smart Home/home automation milestone. |
| CASE-01–12-PUB | Article publication dates on all 12 case pages, explicitly distinguished from installation dates. |
| CASE-04/05/07/11-ADD | Approved installation details for the office, retail LAN, university network and recorder replacement cases. |
| AS-CASE-01–12 | Localized descriptive captions/alt text for the 24 existing photos, including gallery selection and project cards. Existing enhanced images and framing retained. |

## Content still requiring company input

- Authentic customer testimonials and publication permission; no testimonial block or placeholder is added.
- A reconciled warranty matrix, detailed exclusions/fees, survey eligibility, service limits and current maintenance/rental terms.
- Complete company policies and their effective dates, beyond the supplied factual website text.
- Current vacancies, credentials and additional milestones supported by evidence.
- Exact approved client identities where uncertain, original brand artwork and any additional photo permissions. Existing approved logo placement is preserved; provisional names are not introduced.
- Native high-resolution project photos if available. Existing enhanced images are not described as native originals.

These are content gaps, not messages to display to website visitors. Refer to the local unresolved-question register for the detailed internal assignments.

## Validation

- Production build and TypeScript passed; 153 exported page copies audited.
- 162 localized page/layout checks passed across 320, 375, 390, 430, 768 and 1440px; no horizontal overflow.
- All 36 localized case galleries passed photo switching, image decoding and matching caption/alt-text checks.
- Existing review and revision suites passed: 21 landing layouts, accessibility, LINE dialog, language routes, enquiry validation, attachment drafting and video controls. No external enquiry was sent.
- Mobile warranty/form/gallery and desktop company-history screenshots inspected.

Public copy is centralized in `rebrand/src/content/company-copy.ts` and photo descriptions in `project-captions.ts`. Landing, corporate, enquiry and gallery components consume those entries. Existing artwork, image files, contact destinations and submission mechanisms are retained.
