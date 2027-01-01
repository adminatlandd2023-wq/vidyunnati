import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd)).subscribe(({ urlAfterRedirects }) => this.update(urlAfterRedirects));
    this.update(this.router.url);
  }

  private update(url: string): void {
    const path = url.split('?')[0].split('#')[0];
    const isPublic = path === '/' || ['/request-access', '/terms', '/acceptable-use', '/disclaimer', '/privacy'].includes(path);
    const titles: Record<string, string> = {
      '/': 'Vidyunnati | AI Accelerated Learning',
      '/request-access': 'Request access | Vidyunnati',
      '/terms': 'Terms of Use | Vidyunnati',
      '/acceptable-use': 'Acceptable Use | Vidyunnati',
      '/disclaimer': 'Disclaimer | Vidyunnati',
      '/privacy': 'Privacy Policy | Vidyunnati'
    };
    const descriptions: Record<string, string> = {
      '/': 'Accelerate practical learning with concise lessons, 24/7 AI support from Jen, and a human Admin who can step in when you need another perspective.',
      '/request-access': 'Request Vidyunnati membership access to concise practical courses and optional human advisor support.'
    };
    this.title.setTitle(titles[path] ?? 'Vidyunnati');
    this.meta.updateTag({ name: 'description', content: descriptions[path] ?? 'Vidyunnati practical learning platform.' });
    this.meta.updateTag({ name: 'robots', content: isPublic ? 'index,follow' : 'noindex,nofollow' });
    const canonical = `https://vidyunnati.in${path === '/' ? '/' : path}`;
    let canonicalLink = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) { canonicalLink = this.document.createElement('link'); canonicalLink.rel = 'canonical'; this.document.head.appendChild(canonicalLink); }
    canonicalLink.href = canonical;
    this.meta.updateTag({ property: 'og:url', content: canonical });
  }
}
