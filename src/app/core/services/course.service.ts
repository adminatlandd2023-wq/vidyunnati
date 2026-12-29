import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, retry, shareReplay } from 'rxjs';
import { Course } from '../models';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly http = inject(HttpClient);
  private coursesRequest$?: Observable<Course[]>;

  getCourses(): Observable<Course[]> {
    this.coursesRequest$ ??= defer(() => this.http.get<Course[]>('assets/data/courses.json')).pipe(
      retry({ count: 2, delay: 250 }),
      map(courses => {
        if (!Array.isArray(courses)) throw new Error('The course catalogue has an invalid format.');
        return courses;
      }),
      shareReplay({ bufferSize: 1, refCount: false })
    );
    return this.coursesRequest$;
  }

  reload(): Observable<Course[]> {
    this.coursesRequest$ = undefined;
    return this.getCourses();
  }

  getCourse(courseId: string): Observable<Course | undefined> {
    return this.getCourses().pipe(map((courses) => courses.find((course) => course.id === courseId)));
  }
}
