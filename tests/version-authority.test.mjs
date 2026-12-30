// Guards the single authoritative product version across the files that
// declare it. Historical changelog/README section headings (e.g. the
// v9.3.4 feature section) are deliberately NOT checked.
// Run: npm run test:version
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('package.json, VERSION, SOURCE_PIN and README current version agree', () => {
  const pkg = JSON.parse(read('package.json')).version;
  assert.equal(read('VERSION').trim(), pkg, 'VERSION != package.json');
  const pin = read('SOURCE_PIN.md').match(/\| Package version \| ([0-9.]+) \|/);
  assert.ok(pin, 'SOURCE_PIN.md package-version row not found');
  assert.equal(pin[1], pkg, 'SOURCE_PIN.md != package.json');
  const readme = read('README.md').match(/current version: \*\*([0-9.]+)\*\*/);
  assert.ok(readme, 'README current-version line not found');
  assert.equal(readme[1], pkg, 'README current version != package.json');
});
