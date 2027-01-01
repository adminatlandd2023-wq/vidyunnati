import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button class="theme-toggle" type="button" (click)="theme.toggle()"
      [attr.aria-label]="theme.mode() === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
      [attr.aria-pressed]="theme.mode() === 'dark'"
      [attr.title]="theme.mode() === 'light' ? 'Switch to dark mode' : 'Switch to light mode'">
      <svg *ngIf="theme.mode() === 'light'; else moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="3.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
      </svg>
      <ng-template #moon><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"/></svg></ng-template>
    </button>
  `,
  styles: [`
    :host{display:inline-flex;flex:none;margin-left:10px}
    .theme-toggle{width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--border);border-radius:50%;background:var(--surface-raised);color:var(--accent);cursor:pointer;transition:background .2s,border-color .2s,transform .2s}
    .theme-toggle:hover{background:var(--surface);border-color:var(--accent);transform:translateY(-1px)}
    .theme-toggle:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    @media(max-width:767px){.theme-toggle{width:34px;height:34px}}
    @media(min-width:768px) and (max-width:1024px){.theme-toggle{width:44px;height:44px}}
  `],
})
export class ThemeToggleComponent {
  readonly theme = inject(ThemeService);
}
