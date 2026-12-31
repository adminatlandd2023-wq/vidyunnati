import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Course } from '../../core/models';
import { CourseService } from '../../core/services/course.service';
import { CourseShelfComponent } from '../public/course-shelf.component';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, CourseShelfComponent],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly courseService = inject(CourseService);
  courses: Course[] = [];
  selectedCourseIndex = 0;
  loading = true;
  error = '';

  ngOnInit(): void { this.loadCourses(); }
  loadCourses(retryRequest = false): void {
    this.loading = true;
    this.error = '';
    this.courses = [];
    (retryRequest ? this.courseService.reload() : this.courseService.getCourses()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: courses => { this.courses = courses; this.selectedCourseIndex = 0; this.loading = false; },
      error: () => {
        this.loading = false;
        this.error = 'The catalogue could not be loaded. Check your connection and try again.';
      }
    });
  }
  openCourse(course: Course): void { void this.router.navigate(['/courses', course.id]); }
}
