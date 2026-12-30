import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, HostListener, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CourseSearchService, SearchEntry, SearchResult } from '../../core/services/course-search.service';

@Component({
  selector: 'app-course-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-search.component.html',
  styleUrl: './course-search.component.scss'
})
export class CourseSearchComponent implements OnInit {
  private readonly searchService = inject(CourseSearchService);
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  private entries: SearchEntry[] = [];
  query = '';
  results: SearchResult[] = [];
  courseId: string | null = null;
  courseTitle = '';
  open = false;
  loading = true;
  error = false;

  ngOnInit(): void {
    this.updateScope(this.router.url);
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => this.updateScope(event.urlAfterRedirects));
    this.searchService.entries.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (entries) => {
        this.entries = entries;
        this.loading = false;
        this.courseTitle = entries.find((entry) => entry.courseId === this.courseId)?.courseTitle ?? '';
        this.updateResults();
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  onInput(value: string): void {
    this.query = value;
    this.open = value.trim().length >= 2;
    this.updateResults();
  }

  onFocus(): void {
    this.open = this.query.trim().length >= 2;
  }

  openFirst(): void {
    const first = this.results[0];
    if (first) {
      void this.router.navigate(['/courses', first.courseId, first.moduleId, first.lessonId]);
      this.clear();
    }
  }

  clear(): void {
    this.query = '';
    this.results = [];
    this.open = false;
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open = false;
  }

  private updateScope(url: string): void {
    const match = /^\/courses\/([^/?#]+)/.exec(url);
    this.courseId = match ? decodeURIComponent(match[1]) : null;
    this.courseTitle = this.entries.find((entry) => entry.courseId === this.courseId)?.courseTitle ?? '';
    this.updateResults();
  }

  private updateResults(): void {
    this.results = this.searchService.search(this.entries, this.query, this.courseId);
  }
}
