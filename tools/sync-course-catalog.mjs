import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const canonicalPath = new URL('../src/assets/data/courses.json', import.meta.url);
const functionsPath = new URL('../functions/courses.json', import.meta.url);
const canonicalText = readFileSync(canonicalPath, 'utf8');
const courses = JSON.parse(canonicalText.replace(/^\uFEFF/, ''));
if (!Array.isArray(courses) || courses.some(course => !course?.id || !course?.title)) {
  throw new Error('Canonical course catalog is invalid.');
}
writeFileSync(functionsPath, canonicalText, 'utf8');
console.log(`Synced ${courses.length} course records to ${fileURLToPath(functionsPath)}.`);
