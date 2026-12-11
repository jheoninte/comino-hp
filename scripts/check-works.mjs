import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const root = new URL('../public/', import.meta.url);
const works = JSON.parse(readFileSync(new URL('../content/works.json', import.meta.url), 'utf8'));
const sitemap = readFileSync(new URL('sitemap.xml', root), 'utf8');
for (const [home, page, path, lang] of [['index.html','works/index.html','/works/','ja'],['ko/index.html','ko/works/index.html','/ko/works/','ko']]) {
  const html = readFileSync(new URL(page, root), 'utf8');
  const homepage = readFileSync(new URL(home, root), 'utf8');
  for (const text of [html,homepage]) {
    const nav = text.match(/<nav aria-label="(?:メインメニュー|주 메뉴)">([\s\S]*?)<\/nav>/)?.[1];
    assert(nav, `${page}: navigation missing`);
    assert.deepEqual([...nav.matchAll(/>(COMPANY|WORKS|BUSINESS|CONTACT)<\/a>/g)].map(x=>x[1]), ['COMPANY','WORKS','BUSINESS','CONTACT']);
    assert(!/data-site-nav[^>]*target=/.test(nav), 'Primary navigation should stay in this tab');
  }
  assert(!homepage.includes('class="genre-grid"'), 'Catalogue must live on WORKS');
  assert(homepage.includes(`href="${path}"`));
  assert.equal((html.match(/<article class="work"/g)||[]).length, works.length);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(html.includes(`<html lang="${lang}">`));
  assert(html.includes(`rel="canonical" href="https://comino.co.jp${path}"`));
  for (const alternate of ['/works/','/ko/works/']) assert(html.includes(`href="https://comino.co.jp${alternate}"`));
  for (const w of works) {
    assert(html.includes(`id="${w.id}"`));
    assert(html.includes(w.description[lang]));
    assert(html.includes(lang === 'ko' && w.urlKo ? w.urlKo : w.url));
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema.mainEntity.itemListElement.length,works.length);
  assert(sitemap.includes(`<loc>https://comino.co.jp${path}</loc>`));
}
console.log('WORKS checks passed: navigation, six projects, store links, locale routing, metadata and sitemap.');
