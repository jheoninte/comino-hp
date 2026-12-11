# Comino company website

## Usnote

App landing pages: `/usnote/` (Japanese), `/usnote/ko/` (Korean), `/usnote/en/` (English). `www.comino.co.jp/usnote/` follows the existing redirect to `comino.co.jp/usnote/`.

Edit copy in `scripts/build-usnote.mjs` and appearance in `public/usnote/styles.css`, then run `npm run build` and `npm run check`. The pages have no JavaScript or third-party dependencies. The icon is the unchanged Usnote brand master from the app repository. The localized app screenshots come from isolated sample-data captures in the app repository, not production user data. Support uses the existing corporate email. All three pages link to the iOS app on the App Store (ID 6834614043). These pages do not replace the app's own privacy policy or terms.

Company website for https://comino.co.jp, hosted on Cloudflare Pages (Free).

## Deployment

- DNS: Cloudflare Free
- Domain registration and renewal: XServer Domain
- Hosting: Cloudflare Pages
- Source repository: jheoninte/comino-hp

Existing Google Workspace MX records and Google verification TXT records must be preserved.

## Build and verification

Requires Node.js 20 or newer. No dependencies are required.

```sh
npm run build
npm run check
```

Cloudflare Pages settings: production branch `main`, framework `None`, build command `npm run build`, output directory `public`.

Edit `public/index.html` and `public/corporate.css` for corporate homepage changes; `public/styles.css` retains shared base and font styles. Legal policy originals are retained in `content/legal-source.json`; `scripts/build-legal.mjs` generates the published copies and applies the owner's requested contact address. See `content/SOURCES.md` for provenance.

The website is static and uses no database, paid services or external font services. Contact links open the visitor's email application.

## Domain configuration

Domain registration and renewal remain with XServer Domain. Cloudflare nameservers assigned to this domain are `eugene.ns.cloudflare.com` and `hazel.ns.cloudflare.com`. Preserve all five existing Google Workspace MX records and both Google site-verification TXT records. Domain renewal charges remain separate from free DNS and hosting.

## Languages

Japanese is the default at `/`. Korean is available at `/ko/` through the header language links. `scripts/build-ko.mjs` translates the shared homepage layout during the build. Legal documents remain the original Japanese versions and are explicitly labeled as Japanese in the Korean footer. Registration numbers remain in every footer and in the Japanese sales disclosure, rather than the company overview table.

## SEO and design maintenance

`npm run build` also generates canonical metadata, language alternatives, Open Graph/Twitter tags, structured data and the XML sitemap using `scripts/build-seo.mjs`. Run `npm run check` before deployment. See `SEO.md` for scope and `DESIGN.md` for the current design direction.

Design review uses the installed Vercel `web-design-guidelines` skill (https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) and the existing frontend-design skill.

Fonts: self-hosted Noto Sans JP Variable and Noto Sans KR Variable (Fontsource 5.3.1). SIL Open Font License copies are in `public/assets/fonts/jp/LICENSE` and `public/assets/fonts/kr/LICENSE`. Each language uses one family across headings and body text.

## WORKS catalogue

`/works/` (Japanese) and `/ko/works/` (Korean) contain six apps/games. The main navigation uses COMPANY, WORKS, BUSINESS and CONTACT in both languages. COMPANY, BUSINESS and CONTACT link to homepage sections; WORKS is a separate page. Primary site navigation stays in the same tab. Product/store links retain the existing separate-tab behavior.

Edit `content/works.json` for the catalogue and `public/works.css` for its layout. `scripts/build-works.mjs` generates both localized pages using the corporate header/footer and adds them to the sitemap after the other page generators. Run `npm run build` and `npm run check`. The build uses local assets and needs no network requests. `content/works-assets.json` records official Apple asset provenance; screenshots and icons are optimized as WebP in `public/assets/works/`. Usnote screenshots use the app's existing isolated sample-data captures.
