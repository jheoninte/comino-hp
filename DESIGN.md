# Comino visual direction

## Current corporate direction — 2026-12-06

The owner requested an Apple- and Instagram-inspired refinement. This supersedes the earlier purple corporate palette and asymmetric hero. Use Apple's restrained hierarchy, neutral surfaces, generous space and clear blue actions; confine Instagram-inspired coral/pink/purple to the small existing C brand mark. The official Comino artwork provides the main visual character.

Palette: white #FFFFFF, surface #F5F5F7, ink #1D1D1F, muted #6E6E73, action #0071E3 and link #0066CC. The brand mark alone blends #F9A04B, #E1306C and #833AB4. Contact uses ink with white text. No decorative background gradients or invented statistics.

Type: Apple system fonts where available, with the existing self-hosted Noto Sans JP/KR variable fonts as fallbacks. Hero headings reach 64px desktop with 1.28 line height; body copy uses 15–17px with 1.65–1.85 line height. Preserve readable mobile type and visible keyboard focus.

Layout: centered headline and actions above a wide official Comino image; company introduction, a compact WORKS teaser, Japan business support, company information and contact follow below. Two-column image links have 14px corners; blue action buttons use 24px corners. A light translucent header becomes opaque for reduced transparency preferences. Responsive down to 320px, no hidden-on-load content or autoplay.

Implementation: `public/corporate.css` applies only to `body.corporate` on the Japanese and Korean company homepages. Existing shared base/typography files remain in place; legal and Usnote pages retain their own presentation. Homepages include a versioned corporate stylesheet URL.

## Content constraints

- Japanese default; /ko/ translated homepage. Legal originals stay Japanese, labeled in Korean footer.
- Company name stays two lines, with equal-size Japanese and English names.
- Registration/permit numbers in footer and sales disclosure only, not company overview.
- No standalone footer wordmark; preserve copyright.
- No invented clients, awards, release counts or dates.
- Official Comino artwork only; social JPEG is an export of existing artwork.

## Verification

Usnote is a separate product landing page under `/usnote/`, with Japanese, Korean and English versions. Its app brand takes precedence within this route: paper #FAF8F5, white #FFFFFF, ink #1C1B1A, coral #FF6B92, purple #6840B4 for readable links, and periwinkle #8E91FF in the provided icon. System sans-serif matches the app wordmark. A left-aligned headline and one diary illustration form the hero; three text columns and a support row complete the page. No invented download URL or launch status. Corporate pages retain their own visual direction.

Use frontend-design and Vercel web-design-guidelines; inspect actual desktop/mobile screenshots and language navigation. SEO validation is separate from visual judgment. See SEO.md for implementation and limits.

## Usnote refinement — 2026-12-06

White #FFFFFF is the page canvas; paper #FAF8F5 appears within the app preview, lilac #F3EFF8 frames it, ink #1C1B1A carries headings, muted #69666D carries supporting copy, and purple #6840B4 marks links. Existing self-hosted Noto Sans JP/KR provide consistent CJK typography. The desktop layout pairs a restrained headline and download controls with an actual localized app screenshot; mobile stacks them. The app screenshot uses the existing isolated sample data capture, never live diary data. Feature descriptions run as a quiet list beside one heading. Official localized App Store badges retain their aspect ratios. The disabled web version control sits directly underneath at the same width with a localized coming-soon label. The stylesheet URL includes its content hash to refresh stale browser/CDN caches after changes.

Usnote typography refinement: system fonts take precedence on Apple devices, with the existing licensed Noto CJK fonts as fallbacks. Hero type uses a 56px desktop ceiling and 1.22 line height; body text uses 16–18px with 1.65 line height. The web entry action uses #0071E3, white centered text and an 8px radius, directly below the official store badge. The now-live web app URL is linked in the landing-page source, avoiding the worker fallback that adds an Android label.

## WORKS architecture — 2026-12-12

The corporate header uses COMPANY / WORKS / BUSINESS / CONTACT in English on both Japanese and Korean pages. WORKS is the single catalogue at `/works/` and `/ko/works/`; language switching stays within the catalogue. Other primary links return to the corresponding localized homepage section in the same tab. The homepage retains a brief WORKS introduction instead of its previous game list.

The six projects are Comino, Usnote, CCTV Room 301, VOLTARC, Chronicle Squad and Neon Trickster. Use a three-column desktop grid, two columns on tablets and one on phones. Images lead each entry, followed by genre, title, concise localized description and product/store links. A neutral canvas lets official product art supply the color; no invented release dates, popularity labels or app availability claims. Reference sites informed hierarchy and image emphasis only; no reference-site art is reused. Asset sources are recorded in `content/works-assets.json` and `content/SOURCES.md`.
