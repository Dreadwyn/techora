import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('search page integrates Pagefind UI', () => {
  const page = fs.readFileSync('src/pages/search.astro', 'utf8');
  assert.match(page, /pagefind-ui\.js/);
  assert.match(page, /PagefindUI/);
});
