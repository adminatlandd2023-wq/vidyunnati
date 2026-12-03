import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course, CourseCategory } from '../../core/models';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { CourseService } from '../../core/services/course.service';

@Component({
  selector: 'app-public-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './public-home.component.html',
  styleUrl: './public-home.component.scss'
})
export class PublicHomeComponent implements OnInit {
  private readonly courseService = inject(CourseService);
  readonly categories = COURSE_CATEGORIES;
  courses: Course[] = [];
  featuredCourses: Course[] = [];
  isScrolled = false;
  copied = false;
  mobileMenuOpen = false;

  ngOnInit(): void {
    this.courseService.getCourses().subscribe((courses) => {
      this.courses = courses;
      this.featuredCourses = [...courses].sort(() => Math.random() - 0.5).slice(0, 3);
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 32;
  }

  coursesFor(categoryId: string): Course[] {
    return this.courses.filter((course) => course.categoryId === categoryId);
  }

  scrollTo(sectionId: string): void {
    this.mobileMenuOpen = false;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText('adminatlandd2023@gmail.com');
      this.copied = true;
      window.setTimeout(() => this.copied = false, 1800);
    } catch {
      this.copied = false;
    }
  }

  modulesCount(course: Course): number {
    return course.modules.length;
  }
}
