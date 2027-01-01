import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^\uFEFF/, ''));

test('Functions course catalog stays in sync with the canonical Angular catalog', () => {
  const canonical = readJson('../src/assets/data/courses.json');
  const functions = readJson('./courses.json');
  assert.deepEqual(functions, canonical, 'Run npm run sync:course-catalog and commit the synced Functions copy.');
});
