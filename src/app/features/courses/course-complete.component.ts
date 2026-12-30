import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Course } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CourseService } from '../../core/services/course.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-course-complete',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-complete.component.html',
  styleUrl: './course-complete.component.scss'
})
export class CourseCompleteComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courses = inject(CourseService);
  private readonly auth = inject(AuthService);
  private readonly progress = inject(ProgressService);
  private readonly destroyRef = inject(DestroyRef);
  course?: Course;
  loading = true;
  readonly error = signal('');

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('courseId') ?? '';
    this.courses.getCourse(courseId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: course => {
      const username = this.auth.currentUser()?.username ?? '';
      const progress = course ? this.progress.getCourseProgress(username, course) : undefined;
      if (!course) {
        void this.router.navigate(['/catalogue']);
        return;
      }
      if (!progress || progress.totalLessons === 0 || progress.completedLessons !== progress.totalLessons) {
        void this.router.navigate(['/courses', course.id]);
        return;
      }
      this.course = course;
      this.loading = false;
    }, error: () => { this.loading = false; this.error.set('Course completion could not be loaded. Please try again.'); } });
  }
}
