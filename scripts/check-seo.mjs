import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../public/', import.meta.url);
const site = 'https://comino.co.jp';
const sitemap = readFileSync(new URL('sitemap.xml', root), 'utf8');
const titles = new Set();
for (const [file, path, lang] of [['index.html', '/', 'ja'], ['ko/index.html', '/ko/', 'ko'], ['terms.html', '/terms', 'ja'], ['privacy.html', '/privacy', 'ja'], ['tokushoho.html', '/tokushoho', 'ja'], ['usnote/index.html', '/usnote/', 'ja'], ['usnote/ko/index.html', '/usnote/ko/', 'ko'], ['usnote/en/index.html', '/usnote/en/', 'en']]) {
 const html = readFileSync(new URL(file, root), 'utf8');
 const title = html.match(/<title>(.*?)<\/title>/)?.[1];
 assert(title && !titles.has(title), `${file}: missing/duplicate title`); titles.add(title);
 assert.equal((html.match(/<h1\b/g) || []).length, 1, `${file}: heading hierarchy`);
 assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${file}: multiple canonical tags`);
 assert(html.includes(`rel="canonical" href="${site}${path}"`), `${file}: incorrect canonical`);
 assert(html.includes('name="description" content="'), `${file}: missing description`);
 assert(html.includes('name="robots" content="index,follow,max-image-preview:large"'), `${file}: not indexable`);
 if (path.startsWith('/usnote/')) {
   assert(html.includes('name="twitter:card" content="summary"'));
   assert(html.includes('property="og:image" content="https://comino.co.jp/usnote/assets/icon.png"'));
   for (const [l, p] of [['ja','/usnote/'],['ko','/usnote/ko/'],['en','/usnote/en/'],['x-default','/usnote/']]) assert(html.includes(`hreflang="${l}" href="${site}${p}"`), `${file}: missing reciprocal language link`);
   assert(sitemap.includes(`<loc>${site}${path}</loc>`), `${file}: sitemap omission`);
   continue;
 }
 assert(html.includes('name="twitter:card" content="summary_large_image"'));
 assert(html.includes('property="og:image" content="https://comino.co.jp/assets/og-comino.jpg"'));
 const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 const page = data['@graph'].find(x => x['@type'] === 'WebPage');
 assert.equal(page.inLanguage, lang); assert.equal(page.url, site + path);
 if (path === '/' || path === '/ko/') {
   for (const [l, p] of [['ja','/'],['ko','/ko/'],['x-default','/']]) assert(html.includes(`hreflang="${l}" href="${site}${p}"`), `${file}: missing reciprocal language link`);
   assert(!html.match(/<section[^>]+id="company"[\s\S]*?<\/section>/)[0].includes('T4010401155520'), 'Registration number should remain in footer, not company overview');
 }
 assert(sitemap.includes(`<loc>${site}${path}</loc>`), `${file}: sitemap omission`);
}
assert(existsSync(new URL('assets/og-comino.jpg', root)));
assert(readFileSync(new URL('404.html', root), 'utf8').includes('content="noindex"'));
assert(readFileSync(new URL('robots.txt', root), 'utf8').includes('Sitemap: https://comino.co.jp/sitemap.xml'));
console.log('SEO checks passed: unique titles, descriptions, canonical URLs, hreflang, schemas, social cards, sitemap and 404.');
