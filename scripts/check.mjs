import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../public/', import.meta.url);
for (const name of readdirSync(root, { recursive: true }).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(new URL(name, root), 'utf8');
  const lang = name.startsWith('usnote/en') ? 'en' : name.startsWith('ko') || name.startsWith('usnote/ko') ? 'ko' : 'ja';
  assert(html.includes(`lang="${lang}"`), `${name}: incorrect page language`);
  assert(html.includes('name="viewport"'), `${name}: missing viewport`);
  assert(!html.includes('cs@comino.app'), `${name}: obsolete contact`);
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    assert(existsSync(new URL('.' + (path.endsWith('/') ? path + 'index.html' : path), root)), `${name}: broken local reference ${path}`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes(`id="${id}"`), `${name}: missing anchor ${id}`);
}
const terms = readFileSync(new URL('terms.html', root), 'utf8');
assert.equal((terms.match(/<h2>/g) || []).length, 16, 'All 16 terms sections must render as headings');
const privacy = readFileSync(new URL('privacy.html', root), 'utf8');
assert.equal((privacy.match(/<h2>/g) || []).length, 8);
const legal = readFileSync(new URL('tokushoho.html', root), 'utf8');
assert.equal((legal.match(/<h2>/g) || []).length, 12);
console.log('Checked pages, internal links, section anchors, contact email, and all legal sections.');
