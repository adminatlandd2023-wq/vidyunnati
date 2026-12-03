import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { Course, CourseProgress } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent implements OnInit {
  readonly categories = COURSE_CATEGORIES;
  readonly auth = inject(AuthService);
  private readonly courseService = inject(CourseService);
  private readonly progress = inject(ProgressService);
  courses: Course[] = [];

  ngOnInit(): void { this.courseService.getCourses().subscribe((courses) => this.courses = courses); }
  coursesFor(categoryId: string): Course[] { return this.courses.filter((course) => course.categoryId === categoryId); }
  progressFor(course: Course): CourseProgress { return this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', course); }
}
