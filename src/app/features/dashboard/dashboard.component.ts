import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { Course, CourseCategory, CourseProgress } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly courseService = inject(CourseService);
  private readonly progress = inject(ProgressService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  readonly categories = COURSE_CATEGORIES;
  courses: Course[] = [];
  recentCourses: Course[] = [];
  recentlyCompletedCourses: Course[] = [];
  readonly error = signal('');

  ngOnInit(): void {
    this.courseService.getCourses().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: async (courses) => {
      this.courses = courses;
      const username = this.auth.currentUser()?.username ?? '';
      await this.progress.load(username).catch(() => undefined);
      const recentIds = this.progress.recentlyAccessed(username);
      this.recentCourses = recentIds.map((id) => courses.find((course) => course.id === id)).filter((course): course is Course => !!course);
      const completedIds = this.progress.recentlyCompleted(username);
      this.recentlyCompletedCourses = completedIds.map((id) => courses.find((course) => course.id === id)).filter((course): course is Course => !!course);
    }, error: () => this.error.set('Your learning space could not be loaded. Please refresh and try again.') });
  }

  coursesFor(categoryId: string): Course[] {
    return this.courses.filter((course) => course.categoryId === categoryId);
  }

  progressFor(course: Course): CourseProgress {
    this.progress.changed();
    return this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', course);
  }

  weeklySummary() { this.progress.changed(); return this.progress.weeklySummary(this.auth.currentUser()?.username ?? ''); }

  continueCourse(course: Course): void {
    const username = this.auth.currentUser()?.username ?? '';
    const last = this.progress.lastVisited(username, course.id);
    const firstModule = course.modules[0];
    const firstLesson = firstModule?.lessons[0];
    const module = last ? course.modules.find(item => item.lessons.some(lesson => lesson.id === last.lessonId)) || firstModule : firstModule;
    const lesson = last ? module?.lessons.find(item => item.id === last.lessonId) || firstLesson : firstLesson;
    if (module && lesson) void this.router.navigate(['/courses', course.id, module.id, lesson.id]);
  }

  categoryIndex(category: CourseCategory): string {
    return String(this.categories.findIndex((item) => item.id === category.id) + 1).padStart(2, '0');
  }
}
