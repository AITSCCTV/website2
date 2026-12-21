# Website2 image enhancement

The reviewed set contains 47 enhanced masters: 22 project photographs, five company images, seven service illustrations, the camera entrance, the installation-video poster and 11 logos. Two project photographs and the existing large hero images already exceeded 2K and remain unchanged.

Dedicated local AI super-resolution uses the official Real-ESRGAN NCNN Vulkan `realesrgan-x4plus` photo model. Processing runs on the local NVIDIA GPU. Face reconstruction and generative scene editing are disabled. The earlier generative collage test was rejected and is not included in the website.

Each accepted master has a 2048-pixel longest edge, preserving its original aspect ratio. Existing images already above this threshold remain in place. These are enhanced source images, not claims that the original photographs were captured at 2K or that missing factual detail has been recovered.

## Fidelity and review

- Start with the largest verified original, including original illustration PNGs and official transparent logo files.
- Run neural super-resolution at 4×, then downsample to the target size. Blend with the original enlargement to limit over-smoothing: 55% model output for documentary photographs and service illustrations, 75% for the entrance visual, 30% for logo colour channels.
- Preserve original logo transparency rather than reconstructing silhouettes; apply light conventional edge sharpening to the resized alpha mask. Protect small visible face regions with the original image, enlarged and lightly sharpened conventionally. The rental-case foam and smart-home wall textures are also protected because the unrestricted model altered their patterns.
- Review complete images alongside their originals and inspect output-pixel detail crops. Check framing, visible labels, logos, camera positions, cabling and people before adding a file to the approval ledger.
- Keep original source files, rejected trials, model binaries and comparison sheets in ignored local QA storage. Only reviewed outputs enter the public assets.

## Loading and existing behaviour

`ResponsiveImage.tsx` supplies static WebP `srcset` variants for accepted images. Browsers select an appropriate size for their viewport and pixel density; the 2K master remains available. Small responsive derivatives, cursor icons and functional QR graphics are not native-resolution claims. Transparent logos retain lossless encoding.

The slideshow preloader uses the same responsive selection as the displayed image, avoiding an unnecessary full-size preload. Existing framing, lazy loading, image priorities, links, galleries, language content, animations and contact flows are preserved. The camera entrance uses its full master for the zoom effect.

## Evidence and maintenance

See `IMAGE_ENHANCEMENT_RESULTS.json` for accepted files, source dimensions and hashes, output dimensions, blend settings and review notes. `IMAGE_QUALITY_AUDIT.json` records current master dimensions and responsive exceptions.

`rebrand/scripts/enhance-assets.py` prepares candidates, performs local processing, creates comparisons and installs explicitly reviewed outputs. It never automatically approves generated candidates. `npm run test:images` verifies master dimensions, responsive variants, transparency support and browser image/layout behaviour at 320, 375, 390, 430, 768 and 1440 pixels. The deployment workflow runs this check alongside the established regression suites.

Browser screenshots and test output are stored in `rebrand/qa/enhanced/browser`. This is Chromium viewport emulation, not a physical-device certification.

Local validation passed: production build/type checking, 47 master and 152 variant checks, 18 image page/viewport checks, 72 refinement checks across Thai/English/Chinese, and the established experience, service-progress and entrance suites. All five requested mobile widths and 1440px desktop were checked. See `IMAGE_ENHANCEMENT_TEST_RESULTS.json`.
