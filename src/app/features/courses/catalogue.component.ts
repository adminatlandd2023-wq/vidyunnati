import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_CATEGORIES } from '../../core/course-categories';
import { Course, CourseProgress } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  loading = true;
  error = '';

  ngOnInit(): void { this.loadCourses(); }
  loadCourses(retryRequest = false): void {
    this.loading = true;
    this.error = '';
    this.courses = [];
    (retryRequest ? this.courseService.reload() : this.courseService.getCourses()).subscribe({
      next: courses => { this.courses = courses; this.loading = false; },
      error: () => {
        this.loading = false;
        this.error = 'The catalogue could not be loaded. Check your connection and try again.';
      }
    });
  }
  coursesFor(categoryId: string): Course[] { return this.courses.filter((course) => course.categoryId === categoryId); }
  progressFor(course: Course): CourseProgress { return this.progress.getCourseProgress(this.auth.currentUser()?.username ?? '', course); }
}
