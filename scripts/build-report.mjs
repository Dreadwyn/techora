import fs from 'node:fs';
import path from 'node:path';

const GUIDES_DIR = path.resolve('src/content/guides');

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
const byCategory = {};
for (const file of files) {
  const cat = path.relative(GUIDES_DIR, file).split(path.sep)[0];
  byCategory[cat] = (byCategory[cat] || 0) + 1;
}

console.log('\n=== Techora Build Report ===');
console.log(`Total guides: ${files.length}`);
console.log('By category:', byCategory);
console.log('============================\n');
