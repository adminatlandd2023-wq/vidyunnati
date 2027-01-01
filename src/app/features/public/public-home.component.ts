import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, HostListener, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs';
import { Course } from '../../core/models';
import { CourseService } from '../../core/services/course.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle.component';
import { CourseShelfComponent } from './course-shelf.component';

@Component({
  selector: 'app-public-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, CourseShelfComponent, ThemeToggleComponent],
  templateUrl: './public-home.component.html',
  styleUrl: './public-home.component.scss'
})
export class PublicHomeComponent implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  courses: Course[] = [];
  readonly courseError = signal('');
  isScrolled = false;
  activeSection = 'top';
  mobileMenuOpen = false;
  selectedCourseIndex = 0;
  hoveredShelfIndex = -1;
  overviewCourse: Course | null = null;

  ngOnInit(): void {
    const landingSection = this.route.snapshot.data['landingSection'] as string | undefined;
    this.activeSection = landingSection || 'top';
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      const section = this.route.snapshot.data['landingSection'] as string | undefined;
      if (!section) return;
      window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
    });
    this.courseService.getCourses().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: (courses) => {
      this.courses = courses;
    }, error: () => this.courseError.set('Course highlights could not be loaded. Please refresh and try again.') });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 32;
    const sections = ['why', 'courses', 'pricing', 'contact'];
    const current = sections.find(id => {
      const element = document.getElementById(id);
      return element && element.getBoundingClientRect().top <= 140 && element.getBoundingClientRect().bottom > 140;
    });
    this.activeSection = current || (window.scrollY < 180 ? 'top' : this.activeSection);
  }

  @HostListener('document:click', ['$event'])
  closeMobileMenuOnOutsideClick(event: MouseEvent): void {
    if (!this.mobileMenuOpen || !(event.target instanceof Node)) return;
    const root = this.host.nativeElement;
    if (root.querySelector('.menu-toggle')?.contains(event.target) || root.querySelector('#mobile-nav')?.contains(event.target)) return;
    this.mobileMenuOpen = false;
  }

  @HostListener('window:resize')
  closeMobileMenuOnDesktop(): void {
    if (window.innerWidth > 767) this.mobileMenuOpen = false;
  }

  @HostListener('window:keydown', ['$event'])
  browseShelfWithArrowKeys(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.mobileMenuOpen) this.mobileMenuOpen = false;
      else if (this.overviewCourse) this.closeCourseOverview();
      return;
    }
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.mobileMenuOpen || this.overviewCourse || !this.courses.length) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, [contenteditable="true"]')) return;
    const shelf = this.host.nativeElement.querySelector('.course-shelf');
    const bounds = shelf?.getBoundingClientRect();
    if (!bounds || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
    event.preventDefault();
    this.selectShelfCourse(this.selectedCourseIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }

  scrollTo(sectionId: string): void {
    this.mobileMenuOpen = false;
    const routeBySection: Record<string, string> = {
      top: '/',
      why: '/why-vidyunnati',
      courses: '/courses',
      pricing: '/membership',
      contact: '/contact'
    };
    void this.router.navigateByUrl(routeBySection[sectionId] || '/');
  }

  lessonsCount(course: Course): number {
    return course.modules.reduce((total, module) => total + module.lessons.length, 0);
  }

  get selectedCourseTitle(): string { return this.courses[this.selectedCourseIndex]?.title ?? ''; }
  get selectedCourseLessonCount(): number {
    const course = this.courses[this.selectedCourseIndex];
    return course ? this.lessonsCount(course) : 0;
  }

  levels(course: Course): string {
    const names = course.modules.map(module => module.title.split(':')[0].trim()).filter(Boolean);
    return [...new Set(names)].slice(0, 3).join(' · ') || 'All levels';
  }

  selectShelfCourse(index: number): void {
    if (!this.courses.length) return;
    this.selectedCourseIndex = (index + this.courses.length) % this.courses.length;
  }

  openCourseOverview(index: number): void {
    this.selectShelfCourse(index);
    this.overviewCourse = this.courses[this.selectedCourseIndex] ?? null;
  }

  hoverShelfCourse(index: number): void { this.hoveredShelfIndex = index; }

  openSelectedCourse(): void {
    const course = this.courses[this.selectedCourseIndex];
    if (course) this.overviewCourse = course;
  }

  closeCourseOverview(): void { this.overviewCourse = null; }
}
