import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('navigation config includes core header and legal links', () => {
  const nav = fs.readFileSync('src/data/navigation.ts', 'utf8');
  assert.match(nav, /\/category\/windows\//);
  assert.match(nav, /\/privacy-policy\//);
  assert.match(nav, /\/editorial-policy\//);
});
