import { describe, expect, it } from 'vitest';
import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { CourseSearchService, SearchEntry } from './course-search.service';

const entries: SearchEntry[] = [
  { courseId: 'angular', courseTitle: 'Angular', moduleId: 'foundations', moduleTitle: 'Foundations', lessonId: 'signals', lessonTitle: 'Signals basics', text: 'Build reactive state with signals.' },
  { courseId: 'csharp', courseTitle: 'C#', moduleId: 'language', moduleTitle: 'Language basics', lessonId: 'types', lessonTitle: 'Types and variables', text: 'Learn static typing.' }
];

describe('CourseSearchService', () => {
  it('searches globally and scopes results to the active course', () => {
    TestBed.configureTestingModule({ providers: [
      CourseSearchService,
      { provide: HttpClient, useValue: { get: () => of(entries) } }
    ] });
    const service = TestBed.inject(CourseSearchService);

    expect(service.search(entries, 'reactive', null).map(item => item.lessonId)).toEqual(['signals']);
    expect(service.search(entries, 'typing', 'angular')).toEqual([]);
    expect(service.search(entries, 'signals', 'angular')[0]?.courseId).toBe('angular');
    expect(service.search(entries, 's', null)).toEqual([]);
  });
});
