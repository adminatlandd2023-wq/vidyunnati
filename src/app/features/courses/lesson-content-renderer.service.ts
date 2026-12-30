import { Injectable, Renderer2, RendererFactory2, inject } from '@angular/core';

export interface LessonTocItem { id: string; title: string; level: number; }

@Injectable({ providedIn: 'root' })
export class LessonContentRendererService {
  private readonly renderer: Renderer2;

  constructor(factory: RendererFactory2) { this.renderer = factory.createRenderer(null, null); }

  enhance(host: HTMLElement): LessonTocItem[] {
    const headings = Array.from(host.querySelectorAll<HTMLElement>('h2, h3'));
    const seen = new Map<string, number>();
    const toc = headings.map((heading) => {
      const base = this.slugify(heading.textContent ?? 'section');
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;
      this.renderer.setAttribute(heading, 'id', id);
      return { id, title: heading.textContent?.trim() ?? 'Section', level: heading.tagName === 'H3' ? 3 : 2 };
    });
    this.wrapTables(host);
    this.transformVideos(host);
    return toc;
  }

  private wrapTables(host: HTMLElement): void {
    for (const table of Array.from(host.querySelectorAll<HTMLTableElement>('table'))) {
      if (table.parentElement?.classList.contains('markdown-table-wrap')) continue;
      const wrapper = this.renderer.createElement('div') as HTMLDivElement;
      this.renderer.addClass(wrapper, 'markdown-table-wrap');
      table.parentElement?.insertBefore(wrapper, table);
      this.renderer.appendChild(wrapper, table);
    }
  }

  private transformVideos(host: HTMLElement): void {
    for (const code of Array.from(host.querySelectorAll<HTMLElement>('pre > code.language-youtube'))) {
      const videoId = code.textContent?.trim() ?? '';
      const pre = code.parentElement;
      if (!pre || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) continue;
      const wrapper = this.renderer.createElement('div') as HTMLDivElement;
      this.renderer.addClass(wrapper, 'lesson-video');
      const thumbnail = this.renderer.createElement('img') as HTMLImageElement;
      this.renderer.setAttribute(thumbnail, 'src', `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
      this.renderer.setAttribute(thumbnail, 'alt', 'YouTube video preview');
      this.renderer.setAttribute(thumbnail, 'loading', 'lazy');
      const play = this.renderer.createElement('button') as HTMLButtonElement;
      this.renderer.setProperty(play, 'type', 'button');
      this.renderer.addClass(play, 'lesson-video__play');
      this.renderer.setAttribute(play, 'aria-label', 'Play embedded YouTube video');
      this.renderer.setProperty(play, 'textContent', '▶');
      const caption = this.renderer.createElement('span') as HTMLSpanElement;
      this.renderer.addClass(caption, 'lesson-video__caption');
      this.renderer.setProperty(caption, 'textContent', 'PLAY VIDEO');
      this.renderer.appendChild(wrapper, thumbnail); this.renderer.appendChild(wrapper, play); this.renderer.appendChild(wrapper, caption);
      this.renderer.listen(play, 'click', () => {
        const frame = this.renderer.createElement('iframe') as HTMLIFrameElement;
        this.renderer.setProperty(frame, 'src', `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`);
        this.renderer.setProperty(frame, 'title', 'Embedded YouTube video');
        this.renderer.setProperty(frame, 'allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        this.renderer.setProperty(frame, 'allowFullscreen', true);
        this.renderer.setProperty(frame, 'referrerPolicy', 'strict-origin-when-cross-origin');
        for (const child of Array.from(wrapper.childNodes)) this.renderer.removeChild(wrapper, child);
        this.renderer.appendChild(wrapper, frame);
      });
      this.renderer.insertBefore(pre.parentNode, wrapper, pre);
      this.renderer.removeChild(pre.parentNode, pre);
    }
  }

  private slugify(value: string): string {
    return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  }
}
