# Comino visual direction

The owner initially requested mnatura.app's spacious light corporate style, then requested more deliberate design and less of a generic AI template. Keep the light canvas, purple brand, two-business structure and Japanese default; replace centered slogans, gradient surfaces and decorative value cards with specific content and official game imagery.

The visual anchor is Comino character artwork beside a Japanese editorial headline. Other sections remain quiet: an asymmetric company introduction, two-column game genres, text-led business-support list and corporate information table.

Palette: paper #FFFEFD, lavender surface #F5F3F7, ink #29232E, muted #68616D, plum #624578, contact panel #33273E. No decorative gradients or generic statistics.

Type: one self-hosted family per language throughout: Noto Sans JP Variable for Japanese and Noto Sans KR Variable for Korean, including headings, Latin text, navigation and company information. Variable weights provide hierarchy without switching families. Fontsource 5.3.1, SIL Open Font License; unicode subsets load only as needed.

Layout: 1100px information grid, 1160px hero; left-aligned. One substantive artwork feature in the hero. Buttons have 5px corners; media has 5–6px corners. No universal pill/card treatment.

Mobile: language choices beside brand, navigation on second row. Hero stacks. All links have 40–44px target height. Visible focus, reduced motion, no hidden-on-load content or autoplay.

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
