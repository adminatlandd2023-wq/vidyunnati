import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { Subscription, switchMap } from 'rxjs';
import { Course, CourseModule, Lesson, LessonLocation } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

interface TocItem { id: string; title: string; level: number; }
interface LessonPointer { module: CourseModule; lesson: Lesson; }

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [CommonModule, RouterLink, MarkdownComponent],
  templateUrl: './lesson.component.html',
  styleUrl: './lesson.component.scss'
})
export class LessonComponent implements OnInit, OnDestroy {
  @ViewChild('markdownHost') markdownHost?: ElementRef<HTMLElement>;

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly auth = inject(AuthService);
  private readonly progress = inject(ProgressService);
  private routeSubscription?: Subscription;
  private scrollHandler = (): void => this.updateActiveHeading();

  course?: Course;
  currentModule?: CourseModule;
  lesson?: Lesson;
  markdownUrl = '';
  tocItems: TocItem[] = [];
  activeHeadingId = '';
  expandedModules = new Set<string>();
  leftOpen = false;
  rightOpen = false;
  completeMessage = false;
  isAlreadyComplete = false;
  previous?: LessonPointer;
  next?: LessonPointer;
  loading = true;
  lessonError = '';

  ngOnInit(): void {
    this.subscribeToLesson();
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
  }

  private subscribeToLesson(): void {
    this.routeSubscription = this.route.paramMap.pipe(
      switchMap((params) => this.courseService.getCourse(params.get('courseId') ?? ''))
    ).subscribe({ next: (course) => {
      const params = this.route.snapshot.paramMap;
      const moduleId = params.get('moduleId') ?? '';
      const lessonId = params.get('lessonId') ?? '';
      const module = course?.modules.find((item) => item.id === moduleId);
      const lesson = module?.lessons.find((item) => item.id === lessonId);
      if (course && !lesson) {
        const currentModule = course.modules.find((item) => item.lessons.some((entry) => entry.id === lessonId));
        if (currentModule) {
          void this.router.navigate(['/courses', course.id, currentModule.id, lessonId], { replaceUrl: true });
          return;
        }
      }
      if (!course || !module || !lesson) {
        void this.router.navigateByUrl('/catalogue');
        return;
      }

      this.course = course;
      this.lessonError = '';
      this.currentModule = module;
      this.lesson = lesson;
      this.markdownUrl = lesson.contentPath;
      this.loading = false;
      this.completeMessage = false;
      this.tocItems = [];
      this.activeHeadingId = '';
      this.leftOpen = false;
      this.rightOpen = false;
      this.expandedModules = new Set([module.id]);

      const username = this.auth.currentUser()?.username ?? '';
      const location: LessonLocation = { courseId: course.id, moduleId: module.id, lessonId: lesson.id };
      this.progress.visitLesson(username, location);
      this.isAlreadyComplete = this.progress.isLessonComplete(username, course.id, lesson.id);
      this.setAdjacentLessons(course, location);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, error: () => {
      this.loading = false;
      this.lessonError = 'The lesson could not be loaded. Check your connection and try again.';
    }});
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    window.removeEventListener('scroll', this.scrollHandler);
  }

  isModuleExpanded(moduleId: string): boolean { return this.expandedModules.has(moduleId); }

  toggleModule(moduleId: string): void {
    if (this.expandedModules.has(moduleId)) this.expandedModules.delete(moduleId);
    else this.expandedModules.add(moduleId);
  }

  isLessonComplete(lesson: Lesson): boolean {
    return this.progress.isLessonComplete(this.auth.currentUser()?.username ?? '', this.course?.id ?? '', lesson.id);
  }

  afterMarkdownReady(): void {
    window.setTimeout(() => {
      this.buildTableOfContents();
      this.wrapWideTables();
      this.transformYouTubePlaceholders();
      this.updateActiveHeading();
    }, 40);
  }

  private buildTableOfContents(): void {
    const host = this.markdownHost?.nativeElement;
    if (!host) return;
    const headings = Array.from(host.querySelectorAll<HTMLElement>('h2, h3'));
    const seen = new Map<string, number>();
    this.tocItems = headings.map((heading) => {
      const base = this.slugify(heading.textContent ?? 'section');
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;
      heading.id = id;
      return { id, title: heading.textContent?.trim() ?? 'Section', level: heading.tagName === 'H3' ? 3 : 2 };
    });
    if (this.tocItems.length) this.activeHeadingId = this.tocItems[0].id;
  }


  private wrapWideTables(): void {
    const host = this.markdownHost?.nativeElement;
    if (!host) return;
    const tables = Array.from(host.querySelectorAll<HTMLTableElement>('table'));
    for (const table of tables) {
      if (table.parentElement?.classList.contains('markdown-table-wrap')) continue;
      const wrapper = document.createElement('div');
      wrapper.className = 'markdown-table-wrap';
      table.parentElement?.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    }
  }

  private transformYouTubePlaceholders(): void {
    const host = this.markdownHost?.nativeElement;
    if (!host) return;
    const blocks = Array.from(host.querySelectorAll<HTMLElement>('pre > code.language-youtube'));
    for (const code of blocks) {
      const videoId = code.textContent?.trim() ?? '';
      const pre = code.parentElement;
      if (!pre || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) continue;

      const wrapper = document.createElement('div');
      wrapper.className = 'lesson-video';
      const thumbnail = document.createElement('img');
      thumbnail.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      thumbnail.alt = 'YouTube video preview';
      thumbnail.loading = 'lazy';
      const play = document.createElement('button');
      play.type = 'button';
      play.className = 'lesson-video__play';
      play.setAttribute('aria-label', 'Play embedded YouTube video');
      play.textContent = '▶';
      const caption = document.createElement('span');
      caption.className = 'lesson-video__caption';
      caption.textContent = 'PLAY VIDEO';
      wrapper.append(thumbnail, play, caption);
      play.addEventListener('click', () => {
        const frame = document.createElement('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
        frame.title = 'Embedded YouTube video';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        wrapper.replaceChildren(frame);
      }, { once: true });
      pre.replaceWith(wrapper);
    }
  }

  private updateActiveHeading(): void {
    const host = this.markdownHost?.nativeElement;
    if (!host || !this.tocItems.length) return;
    const headings = this.tocItems.map((item) => document.getElementById(item.id)).filter((item): item is HTMLElement => !!item);
    let active = headings[0]?.id ?? '';
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= 150) active = heading.id;
      else break;
    }
    this.activeHeadingId = active;
  }

  scrollToHeading(id: string): void {
    const heading = document.getElementById(id);
    if (!heading) return;
    const top = heading.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: 'smooth' });
    this.activeHeadingId = id;
    this.rightOpen = false;
  }

  markComplete(): void {
    if (!this.course || !this.lesson) return;
    const username = this.auth.currentUser()?.username ?? '';
    this.progress.markLessonComplete(username, this.course.id, this.lesson.id);
    this.isAlreadyComplete = true;
    const courseProgress = this.progress.getCourseProgress(username, this.course);
    if (courseProgress.totalLessons > 0 && courseProgress.completedLessons === courseProgress.totalLessons) {
      void this.router.navigate(['/courses', this.course.id, 'complete']);
      return;
    }
    if (this.next) {
      this.goTo(this.next);
      return;
    }
    this.completeMessage = true;
  }

  isCourseComplete(): boolean {
    if (!this.course) return false;
    const progress = this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course);
    return progress.totalLessons > 0 && progress.completedLessons === progress.totalLessons;
  }

  viewCourseCompletion(): void {
    if (this.course && this.isCourseComplete()) void this.router.navigate(['/courses', this.course.id, 'complete']);
  }

  goTo(pointer?: LessonPointer): void {
    if (!this.course || !pointer) return;
    void this.router.navigate(['/courses', this.course.id, pointer.module.id, pointer.lesson.id]);
  }

  backToCourse(): void {
    if (this.course) void this.router.navigate(['/courses', this.course.id]);
  }

  toggleDrawer(side: 'left' | 'right'): void {
    if (side === 'left') { this.leftOpen = !this.leftOpen; this.rightOpen = false; }
    else { this.rightOpen = !this.rightOpen; this.leftOpen = false; }
  }

  closeDrawers(): void { this.leftOpen = false; this.rightOpen = false; }

  retryLesson(): void {
    this.loading = true;
    this.lessonError = '';
    this.routeSubscription?.unsubscribe();
    this.courseService.reload();
    this.subscribeToLesson();
  }


  getCoursePercentage(): number {
    if (!this.course) return 0;
    return this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course).percentage;
  }

  getCourseCounts(): string {
    if (!this.course) return '';
    const value = this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', this.course);
    return `${value.completedLessons} / ${value.totalLessons} lessons complete`;
  }

  private setAdjacentLessons(course: Course, location: LessonLocation): void {
    const flat: LessonPointer[] = course.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
    const index = flat.findIndex((item) => item.module.id === location.moduleId && item.lesson.id === location.lessonId);
    this.previous = index > 0 ? flat[index - 1] : undefined;
    this.next = index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined;
  }

  private slugify(value: string): string {
    return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  }
}
