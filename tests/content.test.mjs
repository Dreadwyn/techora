import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('flagship Bluetooth guide includes required editorial metadata', () => {
  const guide = fs.readFileSync('src/content/guides/windows/fix-bluetooth-not-working-windows-11.md', 'utf8');
  assert.match(guide, /id: "WIN-001"/);
  assert.match(guide, /quickAnswer:/);
  assert.match(guide, /verifiedOsVersion:/);
});
