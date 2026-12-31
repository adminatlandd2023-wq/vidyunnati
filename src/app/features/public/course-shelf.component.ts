import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, inject } from '@angular/core';
import { Course } from '../../core/models';
import { CourseShelf3dComponent } from './course-shelf-3d.component';

@Component({
  selector: 'app-course-shelf',
  standalone: true,
  imports: [CommonModule, CourseShelf3dComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './course-shelf.component.html',
  styleUrl: './course-shelf.component.scss',
})
export class CourseShelfComponent implements OnDestroy {
  @Input({ required: true }) courses: Course[] = [];
  @Input() selectedIndex = 0;
  @Input() opening = false;
  @Output() readonly selectedIndexChange = new EventEmitter<number>();
  @Output() readonly courseOpen = new EventEmitter<Course>();
  private readonly host = inject(ElementRef<HTMLElement>);
  isMobileView = window.matchMedia('(max-width: 767px)').matches;
  hoveredIndex = -1;
  private browseTimer?: ReturnType<typeof setTimeout>;

  get selectedCourse(): Course | undefined { return this.courses[this.selectedIndex]; }
  get lessonCount(): number { return this.selectedCourse?.modules.reduce((count, module) => count + module.lessons.length, 0) ?? 0; }

  select(index: number): void {
    if (this.browseTimer) clearTimeout(this.browseTimer);
    this.browseTimer = undefined;
    if (this.courses.length) this.selectedIndexChange.emit((index + this.courses.length) % this.courses.length);
  }

  selectAnimated(index: number): void {
    // Select the clicked book in one action. The 3D shelf animates the books
    // into their new positions without emitting intermediate selections.
    this.select(index);
  }

  openCourse(course: Course): void { this.courseOpen.emit(course); }

  open(): void {
    if (this.browseTimer) clearTimeout(this.browseTimer);
    if (this.selectedCourse) this.courseOpen.emit(this.selectedCourse);
  }

  ngOnDestroy(): void {
    if (this.browseTimer) clearTimeout(this.browseTimer);
  }

  @HostListener('window:keydown', ['$event'])
  onArrowKey(event: KeyboardEvent): void {
    if (this.opening || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !this.courses.length) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, [contenteditable="true"]')) return;
    const bounds = this.host.nativeElement.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
    event.preventDefault();
    this.select(this.selectedIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }

  @HostListener('window:resize')
  onViewportResize(): void { this.isMobileView = window.matchMedia('(max-width: 767px)').matches; }
}
