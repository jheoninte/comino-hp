import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Keep language switching, home navigation, section jumps and email actions in place.
// Page destinations open separately so visitors can return to the company website.
function updateLinks(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = new URL(entry.name, directory);
    if (entry.isDirectory()) {
      updateLinks(new URL(`${entry.name}/`, directory));
    } else if (entry.name.endsWith('.html')) {
      const original = readFileSync(path, 'utf8');
      const updated = original.replace(/<a\b[^>]*>/g, tag => {
        const href = tag.match(/\bhref="([^"]+)"/)?.[1];
        if (/\bdata-site-nav\b/.test(tag)) return tag.replace(/\s(?:target|rel)="[^"]*"/g, '');
        if (!href || /^(?:#|mailto:|tel:)/.test(href) || href.includes('/#') ||
            /\blang=/.test(tag) || /\bclass="[^"]*\b(?:brand|wordmark|skip|legal-back)\b/.test(tag)) return tag;
        return tag.replace(/\s(?:target|rel)="[^"]*"/g, '').replace(/>$/, ' target="_blank" rel="noopener noreferrer">');
      });
      if (updated !== original) writeFileSync(path, updated);
    }
  }
}

updateLinks(new URL('../public/', import.meta.url));
console.log('Configured page links to open in a new tab.');
