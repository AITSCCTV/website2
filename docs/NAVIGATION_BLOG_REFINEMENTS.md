# Compact navigation and blog previews

- Dropdown panels use narrower widths and 44px minimum rows with tighter padding. The red text-only hover underline and clearance below the reading-progress bar remain.
- A small SVG chevron sits directly beside each navigation label, vertically centered. Both the label and arrow area open the dropdown on mouse hover. Existing links, keyboard controls, Escape handling and mobile toggle buttons remain available; mobile arrow controls retain a 44px target.
- Both blog entries now have large, uncropped preview images using the previously approved 2K router and CCTV illustrations, with localized topic labels and descriptive alternative text. The article pages display the same images. Responsive image variants keep mobile downloads appropriate to the screen.
- Desktop uses two editorial columns; mobile uses one column. Thai, English and Mandarin are supported without new article claims or replacement imagery.

Validation: production build/type checking; 72 refinement page/viewport checks including direct arrow hover, compact row dimensions and image visibility; 36 localized article/viewport checks. Widths: 320, 375, 390, 430, 768 and 1440px. Desktop dropdown and mobile/desktop blog screenshots were inspected. Existing keyboard/touch interaction checks and the deployment regression suite gate publication.

Files: `rebrand/src/components/SiteHeader.tsx`, `CorporatePage.tsx`, `src/app/corporate.css`, `src/content/blog.ts`, and `scripts/refinement-test.mjs`.
