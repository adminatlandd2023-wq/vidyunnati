import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const courses = JSON.parse(read('src/assets/data/courses.json'));

const entries = courses.flatMap((course) => course.modules.flatMap((module) =>
  module.lessons.map((lesson) => {
    const markdown = read(join('src', lesson.contentPath).replaceAll('\\', '/'));
    const text = markdown
      .replace(/```[^\n]*\n/g, ' ')
      .replace(/```/g, ' ')
      .replace(/!?\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[>#*`_|~]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      courseId: course.id,
      courseTitle: course.title,
      moduleId: module.id,
      moduleTitle: module.title,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      text
    };
  })
));

const output = new URL('src/assets/data/search-index.json', root);
writeFileSync(output, JSON.stringify(entries));
console.log(`Indexed ${entries.length} lessons for text search.`);
