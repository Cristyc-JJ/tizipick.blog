import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.html')) {
      htmlFiles.push(full);
    }
  }
}

walk(distDir);

const errors = [];
const titles = new Map();
const descriptions = new Map();
let totalLinksChecked = 0;
let totalImgsChecked = 0;
let totalJsonLd = 0;

function resolveInternalPath(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(distDir, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '');
  const candidates = [
    path.join(distDir, rel),
    path.join(distDir, rel, 'index.html'),
    path.join(distDir, `${rel}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

for (const file of htmlFiles) {
  const relPath = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) errors.push(`${relPath}: missing <title>`);
  else {
    if (titles.has(title) && !relPath.includes('404')) {
      errors.push(`${relPath}: duplicate <title> with ${titles.get(title)} -> "${title}"`);
    }
    titles.set(title, relPath);
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) errors.push(`${relPath}: missing meta description`);
  else {
    if (descriptions.has(desc) && !relPath.includes('404')) {
      errors.push(`${relPath}: duplicate meta description with ${descriptions.get(desc)}`);
    }
    descriptions.set(desc, relPath);
  }

  if (!/<link\s+rel=["']canonical["']/i.test(html)) {
    errors.push(`${relPath}: missing canonical link`);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${relPath}: expected 1 <h1>, found ${h1Matches.length}`);
  }

  const hrefRegex = /href=["'](\/[^"']*)["']/gi;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (href.startsWith('/_astro/') || href.startsWith('/pagefind/')) continue;
    totalLinksChecked++;
    if (!resolveInternalPath(href)) {
      errors.push(`${relPath}: broken internal link "${href}"`);
    }
  }

  const imgRegex = /<img\s+([^>]+)>/gi;
  while ((m = imgRegex.exec(html)) !== null) {
    totalImgsChecked++;
    const attrs = m[1];
    const srcM = attrs.match(/src=["']([^"']+)["']/i);
    const altM = attrs.match(/alt=["']([^"']*)["']/i);
    if (!altM || !altM[1].trim()) {
      errors.push(`${relPath}: <img> missing alt (${srcM ? srcM[1] : 'unknown'})`);
    }
    if (srcM && srcM[1].startsWith('/')) {
      const imgFile = path.join(distDir, srcM[1].replace(/^\/+/, ''));
      if (!fs.existsSync(imgFile)) {
        errors.push(`${relPath}: missing image file "${srcM[1]}"`);
      }
    }
  }

  const ldRegex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  while ((m = ldRegex.exec(html)) !== null) {
    totalJsonLd++;
    try {
      JSON.parse(m[1]);
    } catch {
      errors.push(`${relPath}: invalid JSON-LD`);
    }
  }
}

const requiredFiles = ['sitemap-index.xml', 'robots.txt', 'rss.xml', '404.html', 'pagefind/pagefind-ui.js'];
for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, rf))) {
    errors.push(`dist missing required file: ${rf}`);
  }
}

console.log(`Audited ${htmlFiles.length} HTML pages.`);
console.log(`Checked ${totalLinksChecked} internal links, ${totalImgsChecked} images, ${totalJsonLd} JSON-LD blocks.`);

if (errors.length > 0) {
  console.error('Audit failed with errors:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log('ALL SITE AUDITS PASSED (0 errors).');
