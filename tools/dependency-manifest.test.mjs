import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const packageJson = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const lockfile = JSON.parse(await readFile(join(root, 'package-lock.json'), 'utf8'));
const declared = new Set([
  ...Object.keys(packageJson.dependencies ?? {}),
  ...Object.keys(packageJson.devDependencies ?? {}),
]);
const lockRoot = lockfile.packages?.[''] ?? {};
const locked = new Set([
  ...Object.keys(lockRoot.dependencies ?? {}),
  ...Object.keys(lockRoot.devDependencies ?? {}),
]);

test('package manifest and lockfile declare the same root packages', () => {
  assert.deepEqual([...locked].filter((name) => !declared.has(name)), [], 'lockfile packages missing from package.json');
  assert.deepEqual([...declared].filter((name) => !locked.has(name)), [], 'package.json packages missing from lockfile');
});

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await sourceFiles(path));
    else if (/\.tsx?$/.test(entry.name)) files.push(path);
  }
  return files;
}

function packageName(specifier) {
  if (specifier.startsWith('@')) return specifier.split('/').slice(0, 2).join('/');
  return specifier.split('/')[0];
}

test('application source imports only declared external packages', async () => {
  const missing = [];
  const importPattern = /(?:import\s+(?:type\s+)?[^'";]*?\s+from\s+|import\s*\(\s*)['"]([^'"]+)['"]/g;
  for (const file of await sourceFiles(join(root, 'src'))) {
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(importPattern)) {
      const specifier = match[1];
      if (!specifier.startsWith('.') && !specifier.startsWith('/') && !specifier.startsWith('node:')) {
        const name = packageName(specifier);
        if (!declared.has(name)) missing.push(`${relative(root, file)} -> ${specifier}`);
      }
    }
  }
  assert.deepEqual(missing, [], 'undeclared application dependencies found');
});
