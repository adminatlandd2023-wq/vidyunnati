import { Injectable } from '@angular/core';
import { Course, CourseProgress, LearnerProgressState, LessonLocation } from '../models';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private stateFor(username: string): LearnerProgressState {
    const key = this.storageKey(username);
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as LearnerProgressState;
    } catch {
      // Storage may be unavailable in private or restricted browsing contexts.
    }
    return { completed: [], lastVisited: {}, recentlyAccessed: [] };
  }

  isLessonComplete(username: string, courseId: string, lessonId: string): boolean {
    return this.stateFor(username).completed.includes(this.lessonKey(courseId, lessonId));
  }

  markLessonComplete(username: string, courseId: string, lessonId: string): void {
    const state = this.stateFor(username);
    const key = this.lessonKey(courseId, lessonId);
    if (!state.completed.includes(key)) state.completed.push(key);
    this.save(username, state);
  }

  getCourseProgress(username: string, course: Course): CourseProgress {
    const state = this.stateFor(username);
    const lessons = course.modules.flatMap((module) => module.lessons);
    const completedLessons = lessons.filter((lesson) => state.completed.includes(this.lessonKey(course.id, lesson.id))).length;
    const totalLessons = lessons.length;
    return {
      completedLessons,
      totalLessons,
      percentage: totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)
    };
  }

  visitLesson(username: string, location: LessonLocation): void {
    const state = this.stateFor(username);
    state.lastVisited[location.courseId] = location;
    this.touchCourseInState(state, location.courseId);
    this.save(username, state);
  }

  touchCourse(username: string, courseId: string): void {
    const state = this.stateFor(username);
    this.touchCourseInState(state, courseId);
    this.save(username, state);
  }

  lastVisited(username: string, courseId: string): LessonLocation | undefined {
    return this.stateFor(username).lastVisited[courseId];
  }

  recentlyAccessed(username: string): string[] {
    return this.stateFor(username).recentlyAccessed.slice(0, 3);
  }

  private touchCourseInState(state: LearnerProgressState, courseId: string): void {
    state.recentlyAccessed = [courseId, ...state.recentlyAccessed.filter((id) => id !== courseId)].slice(0, 3);
  }

  private save(username: string, state: LearnerProgressState): void {
    try {
      localStorage.setItem(this.storageKey(username), JSON.stringify(state));
    } catch {
      // Continue gracefully if local browser storage is disabled or full.
    }
  }

  private storageKey(username: string): string {
    return `vidyunnati.progress.v1.${username}`;
  }

  private lessonKey(courseId: string, lessonId: string): string {
    return `${courseId}/${lessonId}`;
  }
}
