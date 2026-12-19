import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
if (!fs.existsSync(DIST_DIR)) {
  console.log('dist/ not found — run astro build before check:seo.');
  process.exit(0);
}

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

const htmlFiles = walk(DIST_DIR);
let errors = 0;
let warnings = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file);
  const html = fs.readFileSync(file, 'utf8');
  if (!/<title>.+?<\/title>/i.test(html)) {
    console.error(`[ERROR] Missing <title>: ${rel}`);
    errors++;
  }
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(html)) {
    console.warn(`[WARN] Missing meta description: ${rel}`);
    warnings++;
  }
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) {
    console.warn(`[WARN] Missing canonical URL: ${rel}`);
    warnings++;
  }
}

console.log(`SEO check complete: ${htmlFiles.length} pages checked, ${errors} errors, ${warnings} warnings.`);
process.exit(errors > 0 ? 1 : 0);
