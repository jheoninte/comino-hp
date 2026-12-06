# Basic SEO and release checks

## Implemented

- Japanese and Korean page titles name the company and real services; each page has a distinct description.
- Absolute canonical URLs use `https://comino.co.jp`. Legal canonicals use the final extensionless URLs served by Cloudflare Pages.
- Japanese/Korean homepages link reciprocally with `hreflang=ja`, `ko`, and `x-default`; Japanese remains the default. The XML sitemap carries the same language alternatives.
- Organization, WebSite and WebPage JSON-LD use stable identifiers and actual company/contact facts. No speculative ratings or review markup.
- Open Graph and Twitter large-image cards use a locally hosted 1200×630 JPEG with image dimensions and localized descriptions.
- The first-screen AVIF has explicit dimensions and high fetch priority; genre images remain lazy loaded. System fonts and static HTML avoid JS and font-loading dependencies.
- All indexable pages are present in the sitemap referenced by robots.txt. A real 404 document is noindex.
- Previous app-policy aliases remain redirected. WWW and root publish the same canonical origin; no claim that a canonical tag alone is an HTTP redirect.

## Validation

`npm run build` generates legal copies, Korean homepage, SEO tags and sitemap. `npm run check` validates local references, one H1, titles, canonicals, reciprocal language alternatives, schema JSON, sitemap coverage and social-image presence.

Before release, view both languages at desktop and phone widths, follow language/navigation links, check console output, then verify public HTTPS responses and the final rendered content.

## Outside this change

Search engine crawling/indexing and ranking are decided by the engines. No indexing or ranking guarantee is made. Search Console/Bing property submission is not configured by this repository; verify account ownership and submit the sitemap there when operating search reports. Domain registration and mail delivery settings are outside this SEO/design change.
