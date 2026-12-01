import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const siteDir = path.resolve('_site');
const issues = [];

function walkHtml(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = walkHtml(siteDir);
console.log(`Checking ${htmlFiles.length} HTML files in _site...`);

const cdnPattern = /https?:\/\/(fonts\.googleapis|fonts\.gstatic|cdnjs\.cloudflare|cdn\.jsdelivr|unpkg\.com)/i;

for (const file of htmlFiles) {
  const rel = '/' + path.relative(siteDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // 1. Check H1 count
  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    issues.push(`${rel}: expected 1 <h1>, found ${h1Matches.length}`);
  }

  // 2. Check <title> length <= 60
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch) {
    issues.push(`${rel}: missing <title>`);
  } else {
    const decodedTitle = titleMatch[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
    if (decodedTitle.length > 60) {
      issues.push(`${rel}: <title> too long (${decodedTitle.length} chars): "${decodedTitle}"`);
    }
    // 3. Check meta description <= 155
    const descMatch = html.match(/<meta\s+name=["']?description["']?\s+content=["']([^"']*)["']/i)
      || html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']?description["']?/i);
    if (!descMatch) {
      issues.push(`${rel}: missing meta description`);
    } else {
      const decodedDesc = descMatch[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      if (decodedDesc.length > 155) {
        issues.push(`${rel}: meta description too long (${decodedDesc.length} chars)`);
      }
      console.log(`SEO ${rel.padEnd(55)} T(${String(decodedTitle.length).padStart(2)}): ${decodedTitle} | D(${decodedDesc.length})`);
    }
  }

  // 4. Check single theme-color
  const themeMatches = html.match(/name=["']?theme-color["']?/gi) || [];
  if (themeMatches.length !== 1) {
    issues.push(`${rel}: expected 1 theme-color meta, found ${themeMatches.length}`);
  }

  // 5. Check JSON-LD validity
  const ldRegex = /<script\s+type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi;
  let ldMatch;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(ldMatch[1]);
    } catch (e) {
      issues.push(`${rel}: invalid JSON-LD: ${e.message}`);
    }
  }

  // 6. Check external CDNs
  if (cdnPattern.test(html)) {
    issues.push(`${rel}: contains third-party CDN URL`);
  }

  // 7. Check internal links and local #anchors
  const hrefRegex = /href=["']([^"']+)["']/gi;
  let hrefMatch;
  while ((hrefMatch = hrefRegex.exec(html)) !== null) {
    const rawHref = hrefMatch[1];
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:')
    ) {
      continue;
    }

    if (rawHref.startsWith('#')) {
      const targetId = rawHref.slice(1);
      if (targetId && !new RegExp(`id=["']?${targetId}["']?`).test(html)) {
        issues.push(`${rel}: broken local anchor #${targetId}`);
      }
      continue;
    }

    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (!cleanPath.startsWith('/')) continue;

    let targetFile;
    if (cleanPath === '/') {
      targetFile = path.join(siteDir, 'index.html');
    } else if (cleanPath.endsWith('/')) {
      targetFile = path.join(siteDir, cleanPath.slice(1), 'index.html');
    } else {
      targetFile = path.join(siteDir, cleanPath.slice(1));
      if (!fs.existsSync(targetFile) && fs.existsSync(targetFile + '.html')) {
        targetFile += '.html';
      }
    }

    if (!fs.existsSync(targetFile)) {
      issues.push(`${rel}: broken internal link "${rawHref}" (missing ${targetFile})`);
    }
  }
}

// 8. Check tool JS gzipped size (< 60 KB excluding jspdf)
const toolJsFiles = [
  'src/assets/js/invoice-calc.js',
  'src/assets/js/invoice-tool.js',
  'src/assets/js/vendor/qrcode.js'
];
let totalRaw = 0;
let totalGzip = 0;
for (const f of toolJsFiles) {
  const buf = fs.readFileSync(f);
  totalRaw += buf.length;
  totalGzip += zlib.gzipSync(buf).length;
}
console.log(`Tool JS total (calc + tool + qrcode): ${totalRaw} bytes raw, ${(totalGzip / 1024).toFixed(2)} KB gzipped`);
if (totalGzip > 60 * 1024) {
  issues.push(`Tool JS gzipped size exceeds 60 KB: ${(totalGzip / 1024).toFixed(2)} KB`);
}

// 9. Check sitemap.xml, robots.txt, and optimized images
if (!fs.existsSync(path.join(siteDir, 'sitemap.xml'))) issues.push('Missing _site/sitemap.xml');
if (!fs.existsSync(path.join(siteDir, 'robots.txt'))) issues.push('Missing _site/robots.txt');
const imgDir = path.join(siteDir, 'assets/img');
if (!fs.existsSync(imgDir)) {
  issues.push('Missing _site/assets/img');
} else {
  const imgs = fs.readdirSync(imgDir);
  console.log('Optimized images in _site/assets/img:', imgs.join(', '));
  if (!imgs.some((f) => f.endsWith('.avif')) || !imgs.some((f) => f.endsWith('.webp'))) {
    issues.push('Expected AVIF and WebP images generated by @11ty/eleventy-img');
  }
}

// 10. Report tool page word counts (prose + FAQ)
for (const f of fs.readdirSync('src/tools').filter((x) => x.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const htmlPath = path.join(siteDir, slug, 'index.html');
  if (fs.existsSync(htmlPath)) {
    const rawHtml = fs.readFileSync(htmlPath, 'utf8');
    const proseStart = rawHtml.indexOf('<div class=prose>') !== -1 ? rawHtml.indexOf('<div class=prose>') : rawHtml.indexOf('<div class="prose">');
    const relatedIdx = rawHtml.indexOf('class=related-section') !== -1 ? rawHtml.indexOf('class=related-section') : rawHtml.indexOf('class="related-section"');
    const slice = proseStart !== -1 ? rawHtml.slice(proseStart, relatedIdx !== -1 ? relatedIdx : undefined) : rawHtml;
    const text = slice.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wc = text ? text.split(' ').length : 0;
    console.log(`Word count /${slug}/: ${wc} words`);
  }
}

if (issues.length > 0) {
  console.error('\nVerification issues found:');
  for (const err of issues) console.error(' - ' + err);
  process.exit(1);
} else {
  console.log('\nAll verification checks passed with 0 issues!');
}
