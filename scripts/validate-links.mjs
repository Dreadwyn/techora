import fs from 'node:fs';
import path from 'node:path';

const GUIDES_DIR = path.resolve('src/content/guides');
const PUBLIC_DIR = path.resolve('public');

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) results.push(full);
  }
  return results;
}

const files = walk(GUIDES_DIR);
const validGuideSlugs = new Set(
  files.map((f) => path.relative(GUIDES_DIR, f).replace(/\\/g, '/').replace(/\.(md|mdx)$/, ''))
);

let errors = 0;
for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const content = fs.readFileSync(file, 'utf8');

  // Check /guides/... links
  for (const m of content.matchAll(/\(\/guides\/([^)#?]+)\)/g)) {
    const slug = m[1].replace(/\/$/, '');
    if (!validGuideSlugs.has(slug)) {
      console.error(`[ERROR] Broken internal guide link in ${rel}: /guides/${slug}/`);
      errors++;
    }
  }

  // Check /ru/guides/... links (RU files are stored as "<slug>-ru")
  for (const m of content.matchAll(/\(\/ru\/guides\/([^)#?]+)\)/g)) {
    const slug = m[1].replace(/\/$/, '');
    if (!validGuideSlugs.has(`${slug}-ru`)) {
      console.error(`[ERROR] Broken internal RU guide link in ${rel}: /ru/guides/${slug}/`);
      errors++;
    }
  }

  // Check /images/... assets exist
  for (const m of content.matchAll(/!\[[^\]]*\]\((\/images\/[^)]+)\)/g)) {
    const assetPath = path.join(PUBLIC_DIR, m[1]);
    if (!fs.existsSync(assetPath)) {
      console.error(`[ERROR] Missing image asset in ${rel}: ${m[1]}`);
      errors++;
    }
  }
}

console.log(`Link validation complete: ${files.length} guides checked, ${errors} errors.`);
process.exit(errors > 0 ? 1 : 0);
