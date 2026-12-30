import { describe, expect, it, beforeEach } from 'vitest';
import { Course } from '../models';
import { ProgressService } from './progress.service';

const course: Course = {
  id: 'angular', title: 'Angular', shortTitle: 'Angular', categoryId: 'technology',
  description: '', eyebrow: '', image: '', visualType: 'abstract', accent: '#fff',
  modules: [{ id: 'foundations', title: 'Foundations', description: '', lessons: [
    { id: 'one', title: 'One', contentPath: '' }, { id: 'two', title: 'Two', contentPath: '' }
  ] }]
};

describe('ProgressService', () => {
  beforeEach(() => localStorage.clear());

  it('tracks completion and calculates course percentage by user', () => {
    const service = new ProgressService();
    service.markLessonComplete('uid-a', 'angular', 'one');

    expect(service.isLessonComplete('uid-a', 'angular', 'one')).toBe(true);
    expect(service.isLessonComplete('uid-b', 'angular', 'one')).toBe(false);
    expect(service.getCourseProgress('uid-a', course)).toEqual({ completedLessons: 1, totalLessons: 2, percentage: 50 });
  });

  it('does not duplicate a completed lesson and remembers the last location', () => {
    const service = new ProgressService();
    service.markLessonComplete('uid-a', 'angular', 'one');
    service.markLessonComplete('uid-a', 'angular', 'one');
    service.visitLesson('uid-a', { courseId: 'angular', moduleId: 'foundations', lessonId: 'two' });

    expect(service.getCourseProgress('uid-a', course).completedLessons).toBe(1);
    expect(service.lastVisited('uid-a', 'angular')?.lessonId).toBe('two');
    expect(service.recentlyAccessed('uid-a')).toEqual(['angular']);
  });
});
