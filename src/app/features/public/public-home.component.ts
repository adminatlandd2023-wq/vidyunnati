import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, HostListener, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Course } from '../../core/models';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { CourseService } from '../../core/services/course.service';

@Component({
  selector: 'app-public-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './public-home.component.html',
  styleUrl: './public-home.component.scss'
})
export class PublicHomeComponent implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly destroyRef = inject(DestroyRef);
  readonly categories = COURSE_CATEGORIES;
  courses: Course[] = [];
  featuredCourses: Course[] = [];
  readonly courseError = signal('');
  isScrolled = false;
  activeSection = 'top';
  mobileMenuOpen = false;

  ngOnInit(): void {
    this.courseService.getCourses().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: (courses) => {
      this.courses = courses;
      this.featuredCourses = courses.slice(0, 3);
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

  coursesFor(categoryId: string): Course[] {
    return this.courses.filter((course) => course.categoryId === categoryId);
  }

  scrollTo(sectionId: string): void {
    this.mobileMenuOpen = false;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  lessonsCount(course: Course): number {
    return course.modules.reduce((total, module) => total + module.lessons.length, 0);
  }

  levels(course: Course): string {
    const names = course.modules.map(module => module.title.split(':')[0].trim()).filter(Boolean);
    return [...new Set(names)].slice(0, 3).join(' · ') || 'All levels';
  }
}
