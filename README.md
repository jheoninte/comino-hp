# Comino company website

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

Edit `public/index.html` and `public/styles.css` for homepage changes. Legal policy originals are retained in `content/legal-source.json`; `scripts/build-legal.mjs` generates the published copies and applies the owner's requested contact address. See `content/SOURCES.md` for provenance.

The website is static and uses no database, paid services or external font services. Contact links open the visitor's email application.

## Domain configuration

Domain registration and renewal remain with XServer Domain. Cloudflare nameservers assigned to this domain are `eugene.ns.cloudflare.com` and `hazel.ns.cloudflare.com`. Preserve all five existing Google Workspace MX records and both Google site-verification TXT records. Domain renewal charges remain separate from free DNS and hosting.

## Languages

Japanese is the default at `/`. Korean is available at `/ko/` through the header language links. `scripts/build-ko.mjs` translates the shared homepage layout during the build. Legal documents remain the original Japanese versions and are explicitly labeled as Japanese in the Korean footer. Registration numbers remain in every footer and in the Japanese sales disclosure, rather than the company overview table.

## SEO and design maintenance

`npm run build` also generates canonical metadata, language alternatives, Open Graph/Twitter tags, structured data and the XML sitemap using `scripts/build-seo.mjs`. Run `npm run check` before deployment. See `SEO.md` for scope and `DESIGN.md` for the current design direction.

Design review uses the installed Vercel `web-design-guidelines` skill (https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) and the existing frontend-design skill.

Fonts: self-hosted Noto Sans JP Variable and Noto Sans KR Variable (Fontsource 5.3.1). SIL Open Font License copies are in `public/assets/fonts/jp/LICENSE` and `public/assets/fonts/kr/LICENSE`. Each language uses one family across headings and body text.
