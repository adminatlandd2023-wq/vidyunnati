import { Injectable, inject } from '@angular/core';
import { Observable, map, of, shareReplay } from 'rxjs';
import { Course } from '../models';
import courseData from '../../../assets/data/courses.json';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private coursesRequest$?: Observable<Course[]>;

  getCourses(): Observable<Course[]> {
    this.coursesRequest$ ??= of(courseData as Course[]).pipe(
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
