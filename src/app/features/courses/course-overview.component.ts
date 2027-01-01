import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';
import { Course, CourseModule, CourseProgress, Lesson } from '../../core/models';

@Component({
  selector: 'app-course-overview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-overview.component.html',
  styleUrl: './course-overview.component.scss'
})
export class CourseOverviewComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly auth = inject(AuthService);
  private readonly progress = inject(ProgressService);
  private readonly destroyRef = inject(DestroyRef);
  course?: Course;
  progressValue: CourseProgress = { completedLessons: 0, totalLessons: 0, percentage: 0 };
  readonly expandedModules = new Set<string>();
  readonly error = signal('');

  ngOnInit(): void {
    this.route.paramMap.pipe(switchMap((params) => this.courseService.getCourse(params.get('courseId') ?? '')), takeUntilDestroyed(this.destroyRef)).subscribe({ next: async (course) => {
      this.course = course;
      if (!course) return;
      const username = this.auth.currentUser()?.username ?? '';
      await this.progress.load(username).catch(() => undefined);
      this.progressValue = this.progress.getCourseProgress(username, course);
      await this.progress.touchCourse(username, course.id).catch(() => undefined);
      this.expandedModules.clear();
    }, error: () => this.error.set('This course could not be loaded. Please try again.') });
  }

  formatIndex(index: number): string { return String(index + 1).padStart(2, '0'); }
  isExpanded(moduleId: string): boolean { return this.expandedModules.has(moduleId); }
  toggleModule(moduleId: string): void { this.expandedModules.has(moduleId) ? this.expandedModules.delete(moduleId) : this.expandedModules.add(moduleId); }
  isComplete(lesson: Lesson): boolean { return this.progress.isLessonComplete(this.auth.currentUser()?.username ?? '', this.course?.id ?? '', lesson.id); }

  get isCourseComplete(): boolean {
    return this.progressValue.totalLessons > 0 && this.progressValue.completedLessons === this.progressValue.totalLessons;
  }

  get courseLevels(): string {
    const levels = this.course?.modules.map(module => module.title.split(':')[0].trim()) ?? [];
    const recognized = [...new Set(levels.filter(level => /^(beginner|intermediate|advanced)$/i.test(level)))];
    return recognized.length ? recognized.join(' · ') : `${this.course?.modules.length ?? 0} modules`;
  }

  continueLearning(): void {
    if (!this.course) return;
    const username = this.auth.currentUser()?.username ?? '';
    const last = this.progress.lastVisited(username, this.course.id);
    const firstModule = this.course.modules[0];
    const firstLesson = firstModule?.lessons[0];
    const targetModule = last
      ? this.course.modules.find((module) => module.lessons.some((lesson) => lesson.id === last.lessonId)) ?? firstModule
      : firstModule;
    const targetLesson = last
      ? targetModule?.lessons.find((lesson) => lesson.id === last.lessonId) ?? firstLesson
      : firstLesson;
    if (targetModule && targetLesson) void this.router.navigate(['/courses', this.course.id, targetModule.id, targetLesson.id]);
  }
}
