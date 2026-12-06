import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../public/', import.meta.url);
const origin = 'https://comino.co.jp';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const metadata = {
 'index.html': { path: '/', lang: 'ja', title: 'COMINO株式会社（コミノ）｜ゲーム開発・運営と日本進出支援', description: 'COMINO株式会社（コミノ）は東京・港区を拠点に、恋愛・乙女ストーリーゲーム「Comino」の企画・開発・運営と、日本の法人設立・事業運営を支援しています。日本語・韓国語でお問い合わせいただけます。' },
 'ko/index.html': { path: '/ko/', lang: 'ko', title: 'COMINO 주식회사(코미노) | 게임 개발·운영과 일본 진출 지원', description: '도쿄 미나토구의 COMINO 주식회사(코미노)는 로맨스·스토리 게임 Comino를 기획·개발·운영하고 일본 법인 설립과 현지 사업 운영을 지원합니다. 한국어·일본어로 상담하실 수 있습니다.' },
 'terms.html': { path: '/terms', lang: 'ja', title: '利用規約｜COMINO株式会社（コミノ）', description: 'COMINO株式会社が提供するゲーム・アプリサービスの利用規約です。アカウント、コンテンツ、ゲーム内通貨、禁止事項、お問い合わせ方法について定めています。' },
 'privacy.html': { path: '/privacy', lang: 'ja', title: 'プライバシーポリシー｜COMINO株式会社（コミノ）', description: 'COMINO株式会社のゲーム・関連サービスにおける個人情報の取り扱い、利用目的、広告とトラッキング、開示・削除請求、お問い合わせ窓口をご案内します。' },
 'tokushoho.html': { path: '/tokushoho', lang: 'ja', title: '特定商取引法に基づく表記｜COMINO株式会社', description: 'COMINO株式会社の販売事業者情報、所在地、販売価格、支払方法、キャンセル・返品条件、適格請求書発行事業者登録番号と古物商許可番号を掲載しています。' },
};
const organization = {
 '@type': 'Organization', '@id': `${origin}/#organization`, name: 'COMINO株式会社', legalName: 'COMINO株式会社', alternateName: ['COMINO Inc.', 'コミノ', '코미노'], url: `${origin}/`,
 logo: { '@type': 'ImageObject', url: `${origin}/favicon.svg`, width: 64, height: 64 },
 image: `${origin}/assets/og-comino.jpg`, email: 'info@comino.co.jp',
 address: { '@type': 'PostalAddress', postalCode: '105-0022', addressRegion: '東京都', addressLocality: '港区', streetAddress: '海岸一丁目1番1-3116号', addressCountry: 'JP' },
 contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'info@comino.co.jp', availableLanguage: ['ja', 'ko'] },
 sameAs: ['https://www.comino.app/', 'https://twitter.com/comino_app'],
};
const website = { '@type': 'WebSite', '@id': `${origin}/#website`, name: 'COMINO株式会社', alternateName: ['COMINO', 'コミノ', '코미노'], url: `${origin}/`, inLanguage: ['ja', 'ko'], publisher: { '@id': organization['@id'] } };
for (const [file, data] of Object.entries(metadata)) {
 let html = readFileSync(new URL(file, root), 'utf8').replaceAll('\r\n', '\n');
 html = html.replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta (?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g, '')
   .replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
 const page = { '@type': 'WebPage', '@id': `${origin}${data.path}#webpage`, url: `${origin}${data.path}`, name: data.title, description: data.description, inLanguage: data.lang, isPartOf: { '@id': website['@id'] }, about: { '@id': organization['@id'] } };
 const graph = file.includes('index.html') ? [organization, website, page] : [page];
 const home = file.includes('index.html');
 const seo = `
  <title>${escape(data.title)}</title>
  <meta name="description" content="${escape(data.description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${origin}${data.path}">
  ${home ? `<link rel="alternate" hreflang="ja" href="${origin}/"><link rel="alternate" hreflang="ko" href="${origin}/ko/"><link rel="alternate" hreflang="x-default" href="${origin}/">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="COMINO株式会社">
  <meta property="og:title" content="${escape(data.title)}">
  <meta property="og:description" content="${escape(data.description)}">
  <meta property="og:url" content="${origin}${data.path}">
  <meta property="og:locale" content="${data.lang === 'ko' ? 'ko_KR' : 'ja_JP'}">
  ${home ? `<meta property="og:locale:alternate" content="${data.lang === 'ko' ? 'ja_JP' : 'ko_KR'}">` : ''}
  <meta property="og:image" content="${origin}/assets/og-comino.jpg">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:alt" content="${data.lang === 'ko' ? 'COMINO 주식회사와 Comino 스토리 게임의 등장인물' : 'COMINO株式会社とCominoストーリーゲームのキャラクター'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(data.title)}">
  <meta name="twitter:description" content="${escape(data.description)}">
  <meta name="twitter:image" content="${origin}/assets/og-comino.jpg">
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
 `;
 html = html.replace('</head>', `${seo}</head>`).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
 writeFileSync(new URL(file, root), html);
}
const alternate = path => `<xhtml:link rel="alternate" hreflang="ja" href="${origin}/"/><xhtml:link rel="alternate" hreflang="ko" href="${origin}/ko/"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/>`;
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Object.values(metadata).map(data => `<url><loc>${origin}${data.path}</loc>${['/', '/ko/'].includes(data.path) ? alternate(data.path) : ''}</url>`).join('\n')}\n</urlset>\n`);
console.log('Generated canonical metadata, multilingual sitemap and structured data for five pages.');
