import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';

export interface SearchEntry {
  courseId: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  lessonId: string;
  lessonTitle: string;
  text: string;
}

export interface SearchResult extends SearchEntry {
  snippet: string;
}

@Injectable({ providedIn: 'root' })
export class CourseSearchService {
  private readonly http = inject(HttpClient);
  readonly entries: Observable<SearchEntry[]> = this.http.get<SearchEntry[]>('assets/data/search-index.json').pipe(shareReplay(1));

  search(entries: SearchEntry[], query: string, courseId: string | null): SearchResult[] {
    const phrase = query.trim().toLocaleLowerCase();
    if (phrase.length < 2) return [];
    const terms = phrase.split(/\s+/);
    const matchers = terms.map((term) => new RegExp(`(?<![\\p{L}\\p{N}])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu'));

    return entries
      .filter((entry) => !courseId || entry.courseId === courseId)
      .map((entry) => {
        const title = entry.lessonTitle.toLocaleLowerCase();
        const context = `${entry.courseTitle} ${entry.moduleTitle}`.toLocaleLowerCase();
        const body = entry.text.toLocaleLowerCase();
        const combined = courseId ? `${title} ${body}` : `${title} ${context} ${body}`;
        if (!matchers.every((matcher) => matcher.test(combined))) return null;

        const score = (title.includes(phrase) ? 100 : 0)
          + (context.includes(phrase) ? 30 : 0)
          + (body.includes(phrase) ? 10 : 0)
          + terms.reduce((total, term) => total + (title.includes(term) ? 12 : 0), 0);
        const firstMatch = matchers.map((matcher) => body.search(matcher)).find((index) => index >= 0) ?? 0;
        const start = Math.max(0, firstMatch - 65);
        const end = Math.min(entry.text.length, firstMatch + 135);
        const snippet = `${start ? '…' : ''}${entry.text.slice(start, end).trim()}${end < entry.text.length ? '…' : ''}`;
        return { ...entry, snippet, score };
      })
      .filter((result): result is SearchResult & { score: number } => result !== null)
      .sort((a, b) => b.score - a.score || a.lessonTitle.localeCompare(b.lessonTitle))
      .slice(0, 8)
      .map(({ score: _score, ...result }) => result);
  }
}
