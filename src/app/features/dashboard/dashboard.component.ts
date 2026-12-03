import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { Course, CourseCategory, CourseProgress } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly courseService = inject(CourseService);
  private readonly progress = inject(ProgressService);
  readonly categories = COURSE_CATEGORIES;
  courses: Course[] = [];
  recentCourses: Course[] = [];

  ngOnInit(): void {
    this.courseService.getCourses().subscribe((courses) => {
      this.courses = courses;
      const username = this.auth.currentUser()?.username ?? '';
      const recentIds = this.progress.recentlyAccessed(username);
      this.recentCourses = recentIds.map((id) => courses.find((course) => course.id === id)).filter((course): course is Course => !!course);
    });
  }

  coursesFor(categoryId: string): Course[] {
    return this.courses.filter((course) => course.categoryId === categoryId);
  }

  progressFor(course: Course): CourseProgress {
    return this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', course);
  }

  categoryIndex(category: CourseCategory): string {
    return String(this.categories.findIndex((item) => item.id === category.id) + 1).padStart(2, '0');
  }
}
