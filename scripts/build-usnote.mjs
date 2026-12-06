import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const usnotePages = [
  { lang: 'ja', path: '/usnote/', title: 'Usnote — ふたりの交換日記', description: '何気ない一日を、ふたりの思い出に。Usnoteは、大切な人と日記や写真を分かち合うカップルのためのアプリです。', headline: '何気ない一日を、<br>ふたりの思い出に。', intro: '今日あったこと、伝えたい気持ち。<br>大切な人と綴る、ふたりの交換日記。', more: 'Usnoteについて', contact: 'お問い合わせ', skip: '本文へスキップ', sample: '日記のイメージ', date: '日曜日、ふたりの時間', note: '帰り道、少し遠回り。', entry: 'いつもの道も、一緒に歩くとちょっと特別。<br>今日の小さな幸せを、ここに。', features: 'ふたりのペースで、少しずつ。', items: [['日々を綴る', '長い文章じゃなくても大丈夫。今日の出来事や気持ちを、言葉と写真で残せます。'], ['大切な人とつながる', '招待コードでパートナーとつながり、日記を分かち合うふたりの空間に。'], ['思い出を振り返る', 'カレンダーから日記をたどって、何気ない一日も、大切な記念日も。']], support: 'Usnoteのサポート', supportText: 'ご質問やお困りのことがありましたら、<br>アプリ名「Usnote」を添えてメールでご連絡ください。', company: '運営会社', mail: 'メールで問い合わせる', language: '言語' },
  { lang: 'ko', path: '/usnote/ko/', title: 'Usnote — 둘만의 교환일기', description: '평범한 하루를, 우리의 추억으로. Usnote는 소중한 사람과 일기와 사진을 나누는 커플 일기장입니다.', headline: '평범한 하루를,<br>우리의 추억으로.', intro: '오늘 있었던 일, 전하고 싶은 마음.<br>소중한 사람과 함께 쓰는 둘만의 교환일기.', more: 'Usnote 알아보기', contact: '문의하기', skip: '본문 바로가기', sample: '일기 예시', date: '일요일, 함께한 시간', note: '집으로 가는 길, 조금 돌아서.', entry: '늘 걷던 길도 함께 걸으면 조금 특별해진다.<br>오늘의 작은 행복을 여기에.', features: '우리의 속도로, 조금씩.', items: [['하루를 기록해요', '긴 글이 아니어도 괜찮아요. 오늘의 일과 마음을 글과 사진으로 남겨요.'], ['소중한 사람과 나눠요', '초대 코드로 서로 연결하고, 둘만의 공간에서 일기를 나눠요.'], ['추억을 다시 만나요', '달력에서 일기를 돌아보며 평범했던 하루도, 특별한 기념일도 기억해요.']], support: 'Usnote 고객지원', supportText: '궁금한 점이나 도움이 필요한 일이 있다면<br>앱 이름 ‘Usnote’와 함께 이메일로 알려주세요.', company: '운영회사', mail: '이메일로 문의하기', language: '언어' },
  { lang: 'en', path: '/usnote/en/', title: 'Usnote — Couple Diary & Shared Journal', description: 'Turn everyday moments into shared memories. Usnote is a couple diary for sharing words, photos, and the little things with someone you love.', headline: 'A little of today.<br>A memory for us.', intro: 'The things you did. The words you meant to say.<br>A shared diary for you and your favorite person.', more: 'Discover Usnote', contact: 'Contact', skip: 'Skip to content', sample: 'Example diary', date: 'Sunday, a little time together', note: 'Taking the long way home.', entry: 'The usual walk feels a little different with you.<br>Saving this small happiness here.', features: 'A little closer, at your own pace.', items: [['Write about your day', 'A few words are enough. Keep the moments and feelings of your day in words and photos.'], ['Share with your person', 'Connect with an invitation code and share your diaries in a space for the two of you.'], ['Come back to your memories', 'Find past entries on the calendar, from everyday moments to your special anniversaries.']], support: 'Here to help', supportText: 'Have a question or need a hand?<br>Email us and mention the app name, Usnote.', company: 'About COMINO', mail: 'Email support', language: 'Language' },
];

const origin = 'https://comino.co.jp';
const iosDownloadUrl = 'https://apps.apple.com/us/app/us-today-couple-diary/id6834614043';
const downloadLabels = { ja: 'App Storeからダウンロード', ko: 'App Store에서 다운로드', en: 'Download on the App Store' };
const badgeWidths = { ja: 108.85157, ko: 129.70071, en: 119.66407 };
// Link directly so the deployed web-app worker does not need to replace a disabled control.
const webUrl = 'https://www.comino.co.jp/usnote/app/';
const webLabels = { ja: 'Webではじめる', ko: '웹에서 시작하기', en: 'Get started on the web' };
const comingSoon = { ja: '準備中', ko: '준비 중', en: 'Coming soon' };
const footerLabels = {
  ja: { terms: '利用規約', privacy: 'プライバシーポリシー', contact: 'お問い合わせ' },
  ko: { terms: '이용약관', privacy: '개인정보처리방침', contact: '문의하기' },
  en: { terms: 'Terms of Service', privacy: 'Privacy Policy', contact: 'Contact' },
};
const stylesheetVersion = createHash('sha256').update(readFileSync(new URL('../public/usnote/styles.css', import.meta.url))).digest('hex').slice(0, 10);
for (const p of usnotePages) {
  const directory = new URL(`../public${p.path}`, import.meta.url);
  mkdirSync(directory, { recursive: true });
  const alternates = [...usnotePages.map(x => `<link rel="alternate" hreflang="${x.lang}" href="${origin}${x.path}">`), `<link rel="alternate" hreflang="x-default" href="${origin}/usnote/">`].join('\n');
  writeFileSync(new URL('index.html', directory), `<!doctype html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.title}</title>
  <meta name="description" content="${p.description}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="${origin}${p.path}">
  ${alternates}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Usnote">
  <meta property="og:title" content="${p.title}">
  <meta property="og:description" content="${p.description}">
  <meta property="og:url" content="${origin}${p.path}">
  <meta property="og:image" content="${origin}/usnote/assets/icon.png">
  <meta property="og:image:alt" content="Usnote">
  <meta name="twitter:card" content="summary">
  <link rel="icon" type="image/png" href="/usnote/assets/icon.png">
  <link rel="apple-touch-icon" href="/usnote/assets/icon.png">
${p.lang !== 'en' ? `<link rel="stylesheet" href="/assets/fonts/${p.lang === 'ja' ? 'jp' : 'kr'}/wght.css">` : ''}
  <link rel="stylesheet" href="/usnote/styles.css?v=${stylesheetVersion}">
</head>
<body>
  <a class="skip" href="#main">${p.skip}</a>
  <header class="header wrap">
    <a class="wordmark" href="${p.path}" aria-label="Usnote"><img src="/usnote/assets/icon.png" width="40" height="40" alt="">usnote.</a>
    <nav aria-label="${p.language}">${usnotePages.map(x => `<a href="${x.path}" lang="${x.lang}" hreflang="${x.lang}"${p.lang === x.lang ? ' aria-current="page"' : ''}>${{ja:'日本語',ko:'한국어',en:'English'}[x.lang]}</a>`).join('')}</nav>
  </header>
  <main id="main">
    <section class="hero wrap" aria-labelledby="headline">
      <div class="hero-copy"><h1 id="headline">${p.headline}</h1><p class="intro">${p.intro}</p><div class="hero-actions"><a class="app-store-badge" href="${iosDownloadUrl}"><img src="/usnote/assets/app-store-${p.lang}.svg" width="${badgeWidths[p.lang]}" height="40" alt="${downloadLabels[p.lang]}"></a>${webUrl ? `<a class="button-web" href="${webUrl}">${webLabels[p.lang]}</a>` : `<button class="button-web" type="button" disabled><span>${webLabels[p.lang]}</span><span class="availability">${comingSoon[p.lang]}</span></button>`}</div><p class="tagline" lang="en">Our little moments, together.</p></div>
      <figure class="product-preview"><div class="preview-stage"><div class="phone"><div class="phone-top" aria-hidden="true"><span>usnote.</span><span>♡</span></div><img class="app-screen" src="/usnote/assets/diary-${p.lang}.webp" width="780" height="1688" alt="${p.sample}" fetchpriority="high"></div></div><figcaption>${p.sample}</figcaption></figure>
    </section>
    <section class="about wrap" id="about" aria-labelledby="about-title"><h2 id="about-title">${p.features}</h2><div class="features">${p.items.map(([heading, body]) => `<article><h3>${heading}</h3><p>${body}</p></article>`).join('')}</div></section>
    <section class="support wrap" id="support" aria-labelledby="support-title"><div><h2 id="support-title">${p.support}</h2><p>${p.supportText}</p></div><a class="contact" href="mailto:info@comino.co.jp?subject=Usnote">${p.mail}<span>info@comino.co.jp</span></a></section>
  </main>
  <footer class="footer wrap"><nav class="footer-links" aria-label="${{ja:'関連情報',ko:'약관 및 문의',en:'Legal and contact'}[p.lang]}"><a href="/terms.html" lang="${p.lang}" hreflang="ja">${footerLabels[p.lang].terms}</a><a href="/privacy.html" lang="${p.lang}" hreflang="ja">${footerLabels[p.lang].privacy}</a>${p.lang === 'ja' ? '<a href="/tokushoho.html" lang="ja" hreflang="ja">特定商取引法に基づく表記</a>' : ''}<a href="mailto:info@comino.co.jp" lang="${p.lang}">${footerLabels[p.lang].contact}</a></nav><div class="footer-bottom"><a href="${p.lang === 'ko' ? '/ko/' : '/'}">${p.lang === 'en' ? p.company : `${p.company} · COMINO Inc.`}</a><small>© COMINO Inc. All rights reserved.</small></div></footer>
</body>
</html>
`);
}
const sitemapFile = new URL('../public/sitemap.xml', import.meta.url);
let sitemap = readFileSync(sitemapFile, 'utf8').replace(/<url><loc>https:\/\/comino.co.jp\/usnote\/[\s\S]*?<\/url>\s*/g, '');
const languageLinks = [...usnotePages.map(p => `<xhtml:link rel="alternate" hreflang="${p.lang}" href="${origin}${p.path}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${origin}/usnote/"/>`].join('');
sitemap = sitemap.replace('</urlset>', `${usnotePages.map(p => `<url><loc>${origin}${p.path}</loc>${languageLinks}</url>`).join('\n')}\n</urlset>`);
writeFileSync(sitemapFile, sitemap);
console.log('Generated Usnote landing pages in Japanese, Korean and English, and updated sitemap.');
