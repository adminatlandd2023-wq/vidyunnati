import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { describe, expect, it, vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { CatalogueComponent } from './catalogue.component';
import { CourseService } from '../../core/services/course.service';
import { AuthService } from '../../core/services/auth.service';
import { ProgressService } from '../../core/services/progress.service';

const authStub = { currentUser: signal({ username: 'uid-1' }) };
const course = { id: 'angular', title: 'Angular', shortTitle: 'Angular', categoryId: 'technology', description: 'Learn Angular', eyebrow: 'Technology', image: '', visualType: 'abstract' as const, accent: '#fff', modules: [] };

describe('CatalogueComponent', () => {
  const setup = (courses = of([course])) => {
    TestBed.configureTestingModule({ imports: [CatalogueComponent], providers: [
      { provide: CourseService, useValue: { getCourses: () => courses, reload: () => courses } },
      { provide: AuthService, useValue: authStub },
      { provide: ProgressService, useValue: { getCourseProgress: () => ({ completedLessons: 0, totalLessons: 0, percentage: 0 }) } }
    ] });
    return TestBed.createComponent(CatalogueComponent);
  };

  it('renders loaded courses and clears the loading state', () => {
    const fixture: ComponentFixture<CatalogueComponent> = setup();
    fixture.detectChanges();
    expect(fixture.componentInstance.loading).toBe(false);
    expect(fixture.componentInstance.courses).toHaveLength(1);
  });

  it('exposes a recoverable error when the catalogue load fails', () => {
    const fixture = setup(throwError(() => new Error('offline')));
    fixture.detectChanges();
    expect(fixture.componentInstance.loading).toBe(false);
    expect(fixture.componentInstance.error).toContain('could not be loaded');
  });
});
