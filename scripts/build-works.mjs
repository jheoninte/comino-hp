import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../public/', import.meta.url);
const works = JSON.parse(readFileSync(new URL('../content/works.json', import.meta.url), 'utf8'));
const origin = 'https://comino.co.jp';
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const stylesheet = createHash('sha256').update(readFileSync(new URL('works.css', root))).digest('hex').slice(0, 10);
const locales = {
  ja: {home:'/',path:'/works/',title:'WORKS｜アプリ・ゲーム｜COMINO株式会社',intro:'物語に夢中になる。日常を分かち合う。<br>COMINOのアプリとゲーム。',list:'アプリ・ゲーム一覧',official:'公式サイト',details:'詳しく見る',store:'App Storeで見る',demo:'ブラウザーで試す',skip:'本文へスキップ',preview:'の画面',description:'Comino、Usnote、CCTV Room 301、VOLTARC、Chronicle Squad、Neon Trickster。COMINOのアプリとゲームをご紹介します。',contact:'作品に関するお問い合わせ',contactText:'アプリ名・ゲーム名を添えて、お気軽にご連絡ください。'},
  ko: {home:'/ko/',path:'/ko/works/',title:'WORKS | 앱·게임 | COMINO 주식회사',intro:'이야기에 빠져들고, 일상을 나누고.<br>COMINO의 앱과 게임을 만나보세요.',list:'앱·게임 목록',official:'공식 사이트',details:'자세히 보기',store:'App Store에서 보기',demo:'브라우저에서 체험',skip:'본문 바로가기',preview:' 화면',description:'Comino, Usnote, CCTV Room 301, VOLTARC, Chronicle Squad, Neon Trickster. COMINO의 앱과 게임을 소개합니다.',contact:'작품에 관한 문의',contactText:'앱·게임 이름과 함께 궁금한 점을 알려주세요.'},
};

for (const [lang, l] of Object.entries(locales)) {
  const home = readFileSync(new URL(lang === 'ja' ? 'index.html' : 'ko/index.html', root), 'utf8');
  let header = home.match(/<header class="header">[\s\S]*?<\/header>/)[0];
  header = header.replaceAll('href="#about"', `href="${l.home}#about"`).replaceAll('href="#business"', `href="${l.home}#business"`).replaceAll('href="#contact"', `href="${l.home}#contact"`);
  header = header.replace(`href="${l.path}" lang="en">WORKS`, `href="${l.path}" lang="en" aria-current="page">WORKS`);
  header = header.replace(/href="\/" lang="ja"/, 'href="/works/" lang="ja"').replace(/href="\/ko\/" lang="ko"/, 'href="/ko/works/" lang="ko"');
  const footer = home.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0];
  const cards = works.map((w, index) => {
    const url = lang === 'ko' && w.urlKo ? w.urlKo : w.url;
    const screens = lang === 'ja' && w.screensJa ? w.screensJa : w.screens;
    const media = w.cover
      ? `<img class="work-cover" src="${w.cover}" width="1920" height="750" alt="${escape(w.title)}" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>`
      : screens
        ? screens.map(src => `<img class="work-screen" src="${src}" width="320" height="693" alt="${escape(w.title + l.preview)}" ${index > 2 ? 'loading="lazy"' : ''}>`).join('')
        : `<img class="work-emblem" src="${w.icon}" width="192" height="192" alt="${escape(w.title)}" loading="lazy">`;
    const genreLinks = w.genres ? `<div class="work-genres">${[['isekaistory','異世界','이세계'],['realworldstory','現実世界','현실 세계'],['blyuristory','BL・百合','BL·백합'],['officestory','オフィス','오피스']].map(([slug,ja,ko]) => `<a href="https://www.comino.app/${slug}">${lang === 'ja' ? ja : ko}</a>`).join('')}</div>` : '';
    return `<article class="work" id="${w.id}">
      <a class="work-media ${w.cover ? 'has-cover' : ''} ${w.id}" href="${url}" aria-label="${escape(w.title)}">${media}</a>
      <div class="work-title">${w.icon ? `<img src="${w.icon}" width="44" height="44" alt="" loading="lazy">` : ''}<div><p class="work-kind">${w.type[lang]}</p><h2 translate="no">${escape(w.title)}</h2></div></div>
      <p class="work-description">${w.description[lang]}</p>
      ${genreLinks}
      <div class="work-actions"><a href="${url}">${l[w.linkType]}</a>${w.store ? `<a href="${w.store}">${l.store}</a>` : ''}${w.demo ? `<a href="${w.demo}">${l.demo}</a>` : ''}</div>
    </article>`;
  }).join('\n');
  const schema = {'@context':'https://schema.org','@type':'CollectionPage',name:l.title,url:origin+l.path,inLanguage:lang,mainEntity:{'@type':'ItemList',itemListElement:works.map((w,i)=>({'@type':'ListItem',position:i+1,name:w.title,url:new URL(lang === 'ko' && w.urlKo ? w.urlKo : w.url,origin).href}))}};
  const html = `<!doctype html>
<html lang="${lang}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(l.title)}</title><meta name="description" content="${escape(l.description)}">
  <meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="${origin}${l.path}">
  <link rel="alternate" hreflang="ja" href="${origin}/works/"><link rel="alternate" hreflang="ko" href="${origin}/ko/works/"><link rel="alternate" hreflang="x-default" href="${origin}/works/">
  <meta property="og:type" content="website"><meta property="og:site_name" content="COMINO"><meta property="og:title" content="${escape(l.title)}"><meta property="og:description" content="${escape(l.description)}"><meta property="og:url" content="${origin}${l.path}"><meta property="og:image" content="${origin}/assets/og-comino.jpg">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/assets/og-comino.jpg">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css?v=20261206-usnote-product"><link rel="stylesheet" href="/corporate.css?v=20261212-works"><link rel="stylesheet" href="/works.css?v=${stylesheet}">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
</head><body class="corporate works-page">
  <a class="skip" href="#main">${l.skip}</a>
  ${header}
  <main id="main" class="container works-main"><div class="works-heading"><h1 lang="en">WORKS</h1><p>${l.intro}</p></div><section class="works-grid" aria-label="${l.list}">${cards}</section>
  <section class="works-contact" aria-labelledby="works-contact-title"><div><h2 id="works-contact-title">${l.contact}</h2><p>${l.contactText}</p></div><a href="mailto:info@comino.co.jp">info@comino.co.jp</a></section></main>
  ${footer}
</body></html>\n`;
  const directory = new URL('.' + l.path, root);
  mkdirSync(directory, {recursive:true});
  writeFileSync(new URL('index.html', directory), html);
}
const sitemapPath = new URL('sitemap.xml', root);
const languages = `<xhtml:link rel="alternate" hreflang="ja" href="${origin}/works/"/><xhtml:link rel="alternate" hreflang="ko" href="${origin}/ko/works/"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}/works/"/>`;
let sitemap = readFileSync(sitemapPath, 'utf8').replace(/<url><loc>https:\/\/comino.co.jp\/(?:ko\/)?works\/[\s\S]*?<\/url>\s*/g, '');
sitemap = sitemap.replace('</urlset>', Object.values(locales).map(l=>`<url><loc>${origin}${l.path}</loc>${languages}</url>`).join('\n')+'\n</urlset>');
writeFileSync(sitemapPath,sitemap);
console.log('Generated Japanese and Korean WORKS pages with six projects.');
