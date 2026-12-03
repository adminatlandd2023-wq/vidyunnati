import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { Course } from '../models';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly http = inject(HttpClient);
  private readonly coursesRequest$ = this.http.get<Course[]>('assets/data/courses.json').pipe(shareReplay(1));

  getCourses(): Observable<Course[]> {
    return this.coursesRequest$;
  }

  getCourse(courseId: string): Observable<Course | undefined> {
    return this.coursesRequest$.pipe(map((courses) => courses.find((course) => course.id === courseId)));
  }
}
