import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// Keep the original source snapshot unchanged; apply owner-requested company
// details and contact updates to the rendered corporate-site copies.
const sources = JSON.parse(readFileSync(new URL('../content/legal-source.json', import.meta.url), 'utf8'));
const titles = { terms: '利用規約', privacy: 'プライバシーポリシー', tokushoho: '特定商取引法に基づく表記' };
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const header = `<header class="header"><div class="nav-wrap"><a class="brand" href="/" aria-label="COMINO ホーム"><span class="brand-mark" aria-hidden="true">c</span>COMINO</a><nav aria-label="メインメニュー"><a href="/#games">ゲーム</a><a href="/#business">日本進出支援</a><a href="/#company">会社概要</a><a href="mailto:info@comino.co.jp">お問い合わせ</a></nav><div class="language-switch" role="group" aria-label="Language"><a href="/" lang="ja" aria-current="page">日本語</a><a href="/ko/" lang="ko">한국어</a></div></div></header>`;
const footer = `<footer class="footer"><div class="container"><nav aria-label="関連情報"><a href="/terms.html">利用規約</a><a href="/privacy.html">プライバシーポリシー</a><a href="/tokushoho.html">特定商取引法に基づく表記</a><a href="mailto:info@comino.co.jp">お問い合わせ</a></nav><div class="registration-details"><p>適格請求書発行事業者登録番号：<span>T4010401155520</span></p><p>古物商許可番号：<span>第301082417607号</span></p></div><small>© COMINO Inc. All rights reserved.</small></div></footer>`;
const legalFields = ['販売事業者','運営統括責任者','所在地','お問い合わせ先','販売価格','商品価格以外にお客様に発生する費用','デジタルアイテム等商品の引き渡し、利用可能時期','お支払方法およびお支払時期','キャンセル・返品について','動作環境'];
for (const { id, text } of sources) {
  const title = titles[id];
  assert(title, `Unexpected policy: ${id}`);
  const titleIndex = text.indexOf(title);
  assert(titleIndex >= 0);
  const body = text.slice(titleIndex + title.length).trim().replaceAll('cs@comino.app', 'info@comino.co.jp').replaceAll('東京都港区海岸１丁目１番１－３１１６号', '東京都港区海岸一丁目1番1-3116号').replaceAll('東京都港区海岸1-1-1 アクティ汐留 3116', '東京都港区海岸一丁目1番1-3116号').replaceAll('代表取締役 IENTAE JUN', '代表取締役　全　寅兌　JUN IENTAE').replaceAll('代表者：JUN IENTAE', '代表者：代表取締役　全　寅兌　JUN IENTAE').replaceAll('\u200b', '');
  if (id === 'terms') {
    for (let i = 1; i <= 16; i++) assert(new RegExp(`(?:^|\\n)${i}\\. `).test(body), `Missing terms section ${i}`);
    assert(body.includes('2020年3月1日'));
  }
  let html = body.split(/\n/).map(line => {
    const value = line.trim();
    if (!value) return '';
    if (/^\d+\. [^。]+$/.test(value) || legalFields.includes(value)) return `<h2>${escape(value)}</h2>`;
    return `<p>${escape(value).replace(/https:\/\/[^\s<　]+/g, url => `<a href="${url}">${url}</a>`).replaceAll('info@comino.co.jp', '<a href="mailto:info@comino.co.jp">info@comino.co.jp</a>')}</p>`;
  }).join('\n');
  if (id === 'tokushoho') html += '<h2>適格請求書発行事業者登録番号</h2><p>T4010401155520</p><h2>古物商許可番号</h2><p>第301082417607号</p>';
  writeFileSync(new URL(`../public/${id}.html`, import.meta.url), `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}｜COMINO株式会社</title><meta name="description" content="COMINO株式会社の${title}です。"><link rel="canonical" href="https://comino.co.jp/${id}.html"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css?v=20261206-language"></head><body><a class="skip" href="#main">本文へスキップ</a>${header}<main class="legal-main" id="main"><a class="legal-back" href="/">ホームに戻る</a><h1>${title}</h1>${html}</main>${footer}</body></html>\n`);
}
writeFileSync(new URL('../public/404.html', import.meta.url), `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ページが見つかりません｜COMINO株式会社</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/styles.css?v=20261206-language"></head><body>${header}<main class="legal-main"><h1>ページが見つかりません</h1><p>URLをご確認いただくか、ホームからご覧ください。</p><a class="button primary" href="/">ホームに戻る</a></main>${footer}</body></html>`);
console.log('Generated three complete legal pages and 404 page.');
