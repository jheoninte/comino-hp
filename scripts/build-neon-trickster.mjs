import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const folder=new URL('../public/neon-trickster/',import.meta.url);
mkdirSync(folder,{recursive:true});
writeFileSync(new URL('index.html',folder),readFileSync(new URL('../content/neon-trickster.html',import.meta.url)));
const sitemap=new URL('../public/sitemap.xml',import.meta.url);
let xml=readFileSync(sitemap,'utf8');
if(!xml.includes('<loc>https://comino.co.jp/neon-trickster/</loc>')) xml=xml.replace('</urlset>','<url><loc>https://comino.co.jp/neon-trickster/</loc></url>\n</urlset>');
writeFileSync(sitemap,xml);
console.log('Generated Neon Trickster service and operator page.');
