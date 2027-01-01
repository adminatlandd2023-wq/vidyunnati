import { Injectable, signal } from '@angular/core';
import { getApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { Course, CourseProgress, LearnerProgressState, LessonLocation } from '../models';

interface RemoteProgress {
  exists?: boolean;
  completedLessons?: string[];
  lastVisited?: Record<string, LessonLocation>;
  recentlyAccessed?: string[];
  completedCourses?: Record<string, { completedAt: number }>;
  weeklySummary?: { weekStart: string; lessonVisits: number; lessonsCompleted: number; coursesCompleted: number };
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  readonly changed = signal(0);
  private states = new Map<string, LearnerProgressState>();
  private completedCourses = new Map<string, Record<string, { completedAt: number }>>();
  private weekly = new Map<string, RemoteProgress['weeklySummary']>();
  private loaded = new Set<string>();

  async load(username: string): Promise<void> {
    if (!username || this.loaded.has(username)) return;
    const result = await httpsCallable<Record<string, never>, RemoteProgress>(getFunctions(getApp(), 'asia-south1'), 'getLearnerProgress')({});
    const data = result.data || {};
    const local = this.readLocal(username);
    if (!data.exists && (local.completed.length || Object.keys(local.lastVisited).length || local.recentlyAccessed.length)) {
      for (const key of local.completed) {
        const [courseId, lessonId] = key.split('/');
        if (courseId && lessonId) await this.update(username, { action: 'complete', courseId, lessonId });
      }
      for (const location of Object.values(local.lastVisited)) await this.update(username, { action: 'visit', ...location });
    } else this.setState(username, data);
    this.loaded.add(username);
    this.changed.update(value => value + 1);
  }

  isLessonComplete(username: string, courseId: string, lessonId: string): boolean {
    return this.stateFor(username).completed.includes(this.lessonKey(courseId, lessonId));
  }

  async markLessonComplete(username: string, courseId: string, lessonId: string): Promise<void> {
    const state = this.stateFor(username); const key = this.lessonKey(courseId, lessonId);
    if (!state.completed.includes(key)) state.completed.push(key);
    this.save(username, state); this.states.set(username, state); this.changed.update(value => value + 1);
    await this.update(username, { action: 'complete', courseId, lessonId }).catch(() => undefined);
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

  async visitLesson(username: string, location: LessonLocation): Promise<void> {
    const state = this.stateFor(username); state.lastVisited[location.courseId] = location; state.recentlyAccessed = [location.courseId, ...state.recentlyAccessed.filter(id => id !== location.courseId)].slice(0, 10);
    this.save(username, state); this.states.set(username, state); this.changed.update(value => value + 1);
    await this.update(username, { action: 'visit', ...location }).catch(() => undefined);
  }

  async touchCourse(username: string, courseId: string): Promise<void> { await this.update(username, { action: 'touch', courseId }); }

  lastVisited(username: string, courseId: string): LessonLocation | undefined {
    return this.stateFor(username).lastVisited[courseId];
  }

  recentlyAccessed(username: string): string[] { return this.stateFor(username).recentlyAccessed.slice(0, 10); }
  recentlyCompleted(username: string): string[] { return Object.entries(this.completedCourses.get(username) || {}).sort(([, a], [, b]) => b.completedAt - a.completedAt).map(([courseId]) => courseId).slice(0, 3); }
  weeklySummary(username: string): { weekStart: string; lessonVisits: number; lessonsCompleted: number; coursesCompleted: number } { return this.weekly.get(username) || { weekStart: '', lessonVisits: 0, lessonsCompleted: 0, coursesCompleted: 0 }; }

  private async update(username: string, payload: Record<string, unknown>): Promise<void> {
    if (!username) return;
    const result = await httpsCallable<Record<string, unknown>, RemoteProgress>(getFunctions(getApp(), 'asia-south1'), 'updateLearnerProgress')(payload);
    this.setState(username, result.data || {});
    this.loaded.add(username);
    this.changed.update(value => value + 1);
  }

  private setState(username: string, data: RemoteProgress): void {
    const state = { completed: data.completedLessons || [], lastVisited: data.lastVisited || {}, recentlyAccessed: data.recentlyAccessed || [] };
    this.states.set(username, state);
    this.completedCourses.set(username, data.completedCourses || {});
    this.weekly.set(username, data.weeklySummary);
    this.save(username, state);
  }

  private stateFor(username: string): LearnerProgressState { return this.states.get(username) || this.readLocal(username); }
  private readLocal(username: string): LearnerProgressState { try { return JSON.parse(localStorage.getItem(this.storageKey(username)) || 'null') || { completed: [], lastVisited: {}, recentlyAccessed: [] }; } catch { return { completed: [], lastVisited: {}, recentlyAccessed: [] }; } }
  private save(username: string, state: LearnerProgressState): void { try { localStorage.setItem(this.storageKey(username), JSON.stringify(state)); } catch { /* optional cache */ } }

  private storageKey(username: string): string {
    return `vidyunnati.progress.v1.${username}`;
  }

  private lessonKey(courseId: string, lessonId: string): string {
    return `${courseId}/${lessonId}`;
  }
}
