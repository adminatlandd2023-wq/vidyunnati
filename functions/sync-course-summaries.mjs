import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ projectId: process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || 'vidyunnati' });
const db = getFirestore();
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const coursesPath = resolve(root, 'src/assets/data/courses.json');
const courses = JSON.parse(readFileSync(coursesPath, 'utf8').replace(/^\uFEFF/, ''));
const hash = value => createHash('sha256').update(value).digest('hex');
const summarize = markdown => markdown.replace(/^---[\s\S]*?---\s*/m, '').replace(/^#+\s.*$/gm, '').replace(/```[\s\S]*?```/g, ' ').replace(/[*_`\[\]()>#]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 700);
const operations = [];
const desiredCourseIds = new Set();

for (const course of courses) {
  desiredCourseIds.add(course.id);
  const ref = db.collection('course_summary').doc(course.id);
  const lessons = [];
  for (const module of course.modules || []) {
    for (const lesson of module.lessons || []) {
      const contentPath = resolve(root, 'src', lesson.contentPath);
      const content = readFileSync(contentPath, 'utf8').replace(/^\uFEFF/, '');
      const version = hash(content);
      lessons.push({ id: lesson.id, moduleId: module.id, moduleTitle: module.title, title: lesson.title, summary: summarize(content) });
      operations.push({ type: 'set', ref: ref.collection('lessons').doc(`${module.id}__${lesson.id}`), data: {
        courseId: course.id, moduleId: module.id, moduleTitle: module.title, lessonId: lesson.id,
        title: lesson.title, content, version, sourcePath: lesson.contentPath, updatedAt: new Date().toISOString()
      } });
    }
  }
  const courseVersion = hash(JSON.stringify({ id: course.id, title: course.title, description: course.description, lessons: lessons.map(item => [item.id, item.summary]) }));
  operations.push({ type: 'set', ref, data: {
    courseId: course.id, title: course.title, description: course.description, version: courseVersion,
    lessons, source: 'src/assets/data/courses.json and src/assets/content', updatedAt: new Date().toISOString()
  } });
}

const existingCourses = await db.collection('course_summary').get();
for (const existingCourse of existingCourses.docs) {
  const lessonDocs = await existingCourse.ref.collection('lessons').get();
  const course = courses.find(item => item.id === existingCourse.id);
  const wantedLessonIds = new Set((course?.modules || []).flatMap(module => (module.lessons || []).map(lesson => `${module.id}__${lesson.id}`)));
  for (const lessonDoc of lessonDocs.docs) if (!wantedLessonIds.has(lessonDoc.id)) operations.push({ type: 'delete', ref: lessonDoc.ref });
  if (!desiredCourseIds.has(existingCourse.id)) operations.push({ type: 'delete', ref: existingCourse.ref });
}

for (let offset = 0; offset < operations.length; offset += 450) {
  const batch = db.batch();
  for (const operation of operations.slice(offset, offset + 450)) {
    if (operation.type === 'delete') batch.delete(operation.ref);
    else batch.set(operation.ref, operation.data);
  }
  await batch.commit();
}

console.log(JSON.stringify({ courses: courses.length, lessons: courses.reduce((count, course) => count + (course.modules || []).reduce((sum, module) => sum + (module.lessons || []).length, 0), 0), writes: operations.length }));
