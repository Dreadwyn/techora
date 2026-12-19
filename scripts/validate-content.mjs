import fs from 'node:fs';
import path from 'node:path';

const GUIDES_DIR = path.resolve('src/content/guides');
const REQUIRED_FIELDS = ['id', 'title', 'description', 'category', 'subcategory', 'difficulty', 'status', 'published', 'updated'];
const VALID_DIFFICULTY = new Set(['beginner', 'intermediate', 'advanced']);
const VALID_STATUS = new Set(['draft', 'review', 'published']);

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) results.push(full);
  }
  return results;
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (m) data[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return data;
}

const files = walk(GUIDES_DIR);
const seenIds = new Set();
const seenTitles = new Set();
let errors = 0;
let warnings = 0;

for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const content = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(content);

  if (!fm) {
    console.error(`[ERROR] Missing frontmatter: ${rel}`);
    errors++;
    continue;
  }

  for (const field of REQUIRED_FIELDS) {
    if (!fm[field]) {
      console.error(`[ERROR] Missing "${field}" in ${rel}`);
      errors++;
    }
  }

  if (fm.id) {
    if (seenIds.has(fm.id)) {
      console.error(`[ERROR] Duplicate ID "${fm.id}" in ${rel}`);
      errors++;
    }
    seenIds.add(fm.id);
  }

  if (fm.title) {
    if (seenTitles.has(fm.title.toLowerCase())) {
      console.error(`[ERROR] Duplicate title "${fm.title}" in ${rel}`);
      errors++;
    }
    seenTitles.add(fm.title.toLowerCase());
  }

  if (fm.difficulty && !VALID_DIFFICULTY.has(fm.difficulty)) {
    console.error(`[ERROR] Invalid difficulty "${fm.difficulty}" in ${rel}`);
    errors++;
  }

  if (fm.status && !VALID_STATUS.has(fm.status)) {
    console.error(`[ERROR] Invalid status "${fm.status}" in ${rel}`);
    errors++;
  }

  // Check Markdown images have alt text
  for (const img of content.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    if (!img[1].trim()) {
      console.warn(`[WARN] Empty image alt text in ${rel}: ${img[2]}`);
      warnings++;
    }
  }
}

console.log(`Content validation complete: ${files.length} guides checked, ${errors} errors, ${warnings} warnings.`);
process.exit(errors > 0 ? 1 : 0);
