import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { map, Subscription, switchMap } from 'rxjs';
import { Course, CourseModule, Lesson, LessonLocation } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';
import { LessonContentRendererService, LessonTocItem } from './lesson-content-renderer.service';
import { LessonVendorService } from '../../core/services/lesson-vendor.service';
import { ExerciseEditorComponent, ExerciseEditorAnimation } from './exercise-editor.component';

interface LessonPointer { module: CourseModule; lesson: Lesson; }
interface ExerciseAnimation extends ExerciseEditorAnimation { editor?: boolean; }

const EXERCISE_ANIMATIONS: Record<string, ExerciseAnimation> = {
  'squat-balance': { asset: 'bodyweight-squat', primary: 'Quadriceps', secondary: 'Glutes', support: 'Hamstrings', editor: true },
  'hinge-control': { asset: 'romanian-deadlift', primary: 'Hamstrings', secondary: 'Glutes', support: 'Lower back', editor: true },
  'horizontal-push': { asset: 'dumbbell-bench-press', primary: 'Chest', secondary: 'Triceps', support: 'Front shoulders', editor: true },
  'horizontal-pull': { asset: 'bent-over-dumbbell-row', primary: 'Middle back', secondary: 'Lats', support: 'Biceps', editor: true },
  'vertical-push': { asset: 'dumbbell-shoulder-press', primary: 'Shoulders', secondary: 'Triceps', support: 'Upper chest', editor: true },
  'vertical-pull': { asset: 'lat-pulldown', primary: 'Lats', secondary: 'Biceps', support: 'Middle back', editor: true },
  'single-leg-balance': { asset: 'bodyweight-walking-lunge', primary: 'Quadriceps', secondary: 'Glutes', support: 'Hamstrings' },
  'trunk-bracing': { asset: 'plank', primary: 'Abdominals', secondary: 'Lower back', support: 'Glutes' },
  'chest-press': { asset: 'dumbbell-bench-press', primary: 'Chest', secondary: 'Triceps', support: 'Front shoulders', editor: true },
  'chest-fly': { asset: 'dumbbell-flyes', primary: 'Chest', secondary: 'Front shoulders', support: 'Biceps' },
  'biceps-curl': { asset: 'dumbbell-curl', primary: 'Biceps', secondary: 'Forearms', support: 'Shoulders' },
  'back-row': { asset: 'chest-supported-dumbbell-row', primary: 'Middle back', secondary: 'Lats', support: 'Biceps' },
  'back-pulldown': { asset: 'lat-pulldown', primary: 'Lats', secondary: 'Biceps', support: 'Middle back' },
  'triceps-pushdown': { asset: 'rope-pushdown', primary: 'Triceps', secondary: 'Forearms', support: 'Shoulders' },
  'shoulder-raise': { asset: 'side-lateral-raise', primary: 'Shoulders', secondary: 'Traps', support: 'Core' },
  'dead-bug': { asset: 'dead-bug', primary: 'Abdominals', secondary: 'Hip flexors', support: 'Shoulders' },
  'quadriceps': { asset: 'dumbbell-squat', primary: 'Quadriceps', secondary: 'Glutes', support: 'Hamstrings' },
  'glutes': { asset: 'glute-bridge', primary: 'Glutes', secondary: 'Hamstrings', support: 'Abdominals' },
  'hamstrings': { asset: 'romanian-deadlift', primary: 'Hamstrings', secondary: 'Glutes', support: 'Lower back' },
  'calves': { asset: 'standing-calf-raise', primary: 'Calves', secondary: 'Quadriceps', support: 'Glutes' }
};

@Component({ selector: 'app-lesson', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, RouterLink, MarkdownComponent, ExerciseEditorComponent], templateUrl: './lesson.component.html', styleUrl: './lesson.component.scss' })
export class LessonComponent implements OnInit, OnDestroy {
  @ViewChild('markdownHost') markdownHost?: ElementRef<HTMLElement>;
  private readonly route = inject(ActivatedRoute); private readonly router = inject(Router); private readonly courseService = inject(CourseService); private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly auth = inject(AuthService); private readonly progress = inject(ProgressService); private readonly contentRenderer = inject(LessonContentRendererService); private readonly lessonVendor = inject(LessonVendorService);
  private routeSubscription?: Subscription; private scrollHandler = (): void => this.updateActiveHeading();
  course?: Course; currentModule?: CourseModule; lesson?: Lesson; markdownUrl = ''; tocItems: LessonTocItem[] = []; activeHeadingId = ''; exerciseAnimation?: ExerciseAnimation;
  expandedModules = new Set<string>(); leftOpen = false; rightOpen = false; completeMessage = false; isAlreadyComplete = false;
  previous?: LessonPointer; next?: LessonPointer; loading = true; lessonError = '';

  ngOnInit(): void { void this.lessonVendor.load().catch(() => undefined); this.subscribeToLesson(); window.addEventListener('scroll', this.scrollHandler, { passive: true }); }

  private subscribeToLesson(): void {
    this.routeSubscription = this.route.paramMap.pipe(
      switchMap(params => this.courseService.getCourse(params.get('courseId') ?? '').pipe(map(course => ({ course, params }))))
    ).subscribe({
      next: async ({ course, params }) => {
        const moduleId = params.get('moduleId') ?? ''; const lessonId = params.get('lessonId') ?? '';
        const module = course?.modules.find(item => item.id === moduleId); const lesson = module?.lessons.find(item => item.id === lessonId);
        if (course && !lesson) {
          const containing = course.modules.find(item => item.lessons.some(entry => entry.id === lessonId));
          if (containing) { void this.router.navigate(['/courses', course.id, containing.id, lessonId], { replaceUrl: true }); return; }
        }
        if (!course || !module || !lesson) { void this.router.navigateByUrl('/catalogue'); return; }
        this.course = course; this.lessonError = ''; this.currentModule = module; this.lesson = lesson; this.exerciseAnimation = EXERCISE_ANIMATIONS[lesson.id]; this.markdownUrl = lesson.contentPath;
        this.loading = false; this.completeMessage = false; this.tocItems = []; this.activeHeadingId = ''; this.leftOpen = false; this.rightOpen = false; this.expandedModules = new Set([module.id]);
        const username = this.auth.currentUser()?.username ?? ''; const location: LessonLocation = { courseId: course.id, moduleId: module.id, lessonId: lesson.id };
        await this.progress.load(username).catch(() => undefined); await this.progress.visitLesson(username, location).catch(() => undefined); this.isAlreadyComplete = this.progress.isLessonComplete(username, course.id, lesson.id); this.setAdjacentLessons(course, location); window.scrollTo({ top: 0, behavior: 'auto' }); this.changeDetector.markForCheck();
      }, error: () => { this.loading = false; this.lessonError = 'The lesson could not be loaded. Check your connection and try again.'; this.changeDetector.markForCheck(); }
    });
  }

  ngOnDestroy(): void { this.routeSubscription?.unsubscribe(); window.removeEventListener('scroll', this.scrollHandler); }
  isModuleExpanded(id: string): boolean { return this.expandedModules.has(id); }
  toggleModule(id: string): void { this.expandedModules.has(id) ? this.expandedModules.delete(id) : this.expandedModules.add(id); }
  isLessonComplete(lesson: Lesson): boolean { return this.progress.isLessonComplete(this.auth.currentUser()?.username ?? '', this.course?.id ?? '', lesson.id); }

  afterMarkdownReady(): void { window.setTimeout(() => { const host = this.markdownHost?.nativeElement; if (!host) return; this.tocItems = this.contentRenderer.enhance(host); this.activeHeadingId = this.tocItems[0]?.id ?? ''; this.updateActiveHeading(); this.changeDetector.markForCheck(); }, 40); }

  private updateActiveHeading(): void {
    const host = this.markdownHost?.nativeElement; if (!host || !this.tocItems.length) return;
    const headings = this.tocItems.map(item => host.querySelector<HTMLElement>(`#${CSS.escape(item.id)}`)).filter((item): item is HTMLElement => !!item);
    let active = headings[0]?.id ?? ''; for (const heading of headings) { if (heading.getBoundingClientRect().top <= 150) active = heading.id; else break; } this.activeHeadingId = active;
  }
  scrollToHeading(id: string): void { const heading = this.markdownHost?.nativeElement.querySelector<HTMLElement>(`#${CSS.escape(id)}`); if (!heading) return; window.scrollTo({ top: heading.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' }); this.activeHeadingId = id; this.rightOpen = false; }
  async markComplete(): Promise<void> { if (!this.course || !this.lesson) return; const username = this.auth.currentUser()?.username ?? ''; await this.progress.markLessonComplete(username, this.course.id, this.lesson.id); this.isAlreadyComplete = true; const state = this.progress.getCourseProgress(username, this.course); if (state.totalLessons > 0 && state.completedLessons === state.totalLessons) { void this.router.navigate(['/courses', this.course.id, 'complete']); return; } if (this.next) this.goTo(this.next); else this.completeMessage = true; }
  isCourseComplete(): boolean { if (!this.course) return false; const state = this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course); return state.totalLessons > 0 && state.completedLessons === state.totalLessons; }
  viewCourseCompletion(): void { if (this.course && this.isCourseComplete()) void this.router.navigate(['/courses', this.course.id, 'complete']); }
  goTo(pointer?: LessonPointer): void { if (this.course && pointer) void this.router.navigate(['/courses', this.course.id, pointer.module.id, pointer.lesson.id]); }
  backToCourse(): void { if (this.course) void this.router.navigate(['/courses', this.course.id]); }
  toggleDrawer(side: 'left' | 'right'): void { if (side === 'left') { this.leftOpen = !this.leftOpen; this.rightOpen = false; } else { this.rightOpen = !this.rightOpen; this.leftOpen = false; } }
  closeDrawers(): void { this.leftOpen = false; this.rightOpen = false; }
  retryLesson(): void { this.loading = true; this.lessonError = ''; this.routeSubscription?.unsubscribe(); this.courseService.reload(); this.subscribeToLesson(); }
  getCoursePercentage(): number { return this.course ? this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course).percentage : 0; }
  getCourseCounts(): string { if (!this.course) return ''; const state = this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course); return `${state.completedLessons} / ${state.totalLessons} lessons complete`; }
  private setAdjacentLessons(course: Course, location: LessonLocation): void { const flat = course.modules.flatMap(module => module.lessons.map(lesson => ({ module, lesson }))); const index = flat.findIndex(item => item.module.id === location.moduleId && item.lesson.id === location.lessonId); this.previous = index > 0 ? flat[index - 1] : undefined; this.next = index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined; }
}
