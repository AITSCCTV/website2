Current client-loop assets: `public/images/clients/client-1.png` through `client-8.png` are alpha-boundary crops of the existing eight official-site client-logo sources, in their original order. Only outer transparent margins are trimmed; logo shapes, colors and intrinsic badge backgrounds are unchanged. Shared rendered heights and center alignment normalize the artwork rather than the original padded canvases.

Latest sizing: both tightly cropped logos render at the same 36px artwork height on desktop and a shared responsive 20–28px height on mobile. Natural widths preserve proportions; flex alignment centers their vertical midpoints. This supersedes the equal-width treatment below.

## Current partner logos

- Hiview: https://hiview.co.th/wp-content/uploads/2021/08/hi-view-Logo-2021-1024x264.png — official homepage logo, original transparent PNG retained.
- CP PLUS geometry: https://web.cpplusworld.com/prodassets/corporatelogo/CP_PLUS.webp — official corporate download at https://web.cpplusworld.com/corporatelogo . White matte removed with edge alpha preserved. The symbol uses the white/red dark-background colorway published in https://web.cpplusworld.com/assets/img/logo-footer.png ; red lettering and actual logo geometry preserved. High-resolution transparent derivative: `public/images/partners/cp-plus-official-transparent.png`.
- Both logos use identical responsive 210×64 CSS boxes with `object-fit: contain`, preserving aspect ratio and matching visible width. No nameplate rectangles or generated wordmarks remain in the page.

Earlier asset notes below are historical.

Current service carousel uses seven generated illustrations per the latest user instruction; see SERVICE_IMAGE_PROMPTS.json. The previous installation photo is retained as an unused source asset. CP PLUS and Hiview SVG nameplates are neutral typographic treatments, not official partner/certification logos.

# Official asset provenance

Verified 15 December 2026 against https://www.aitscctv.com (redirects to https://aitscctv.com/).

| Used asset | Published source | Treatment |
| --- | --- | --- |
| `official-smart-home-hero.webp`, `official-smart-home-mobile.webp` | https://aitscctv.com/wp-content/themes/aits-public-ui/assets/images/17390b496320155f-responsive-1066.webp | Largest listed source, 1066×1600. Desktop center crop 1920×1080 and mobile 800×1201; Lanczos resampling and mild sharpening. Published Smart Home category artwork, not claimed as a completed AITS project. |
| `official-cctv-installation.webp` | https://aitscctv.com/wp-content/uploads/2023/03/1-bullet-camera.jpg | Published installation photograph, 600×400; restrained 960×640 resampling/sharpening. Higher-resolution original still preferable if supplied. |
| Classroom article image | https://aitscctv.com/smart-device/ | Existing 1280×960 official image retained. |
| Smart Home article image | https://aitscctv.com/smart-home-9/ | Existing 1024×1536 official image retained. |
| Event-rental article image | https://aitscctv.com/เช่ากล้องวงจรปิด-2/ | Existing 848×1264 official image retained. |
| `aits-cursor-small.png` | Existing official AITS logo derivative | Resized from 32×40 to 20×25; original logo shape retained. |

All processing is conventional resampling/sharpening. No synthesized project details, reviews or customer identities are introduced. The two editorial articles are distinguished from the event project review. Official source logo alternative text is inconsistent; unidentified logos keep neutral accessible labels.
