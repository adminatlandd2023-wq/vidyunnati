import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LessonVendorService {
  private loaded = false;
  private loading?: Promise<void>;

  load(): Promise<void> {
    if (this.loaded) return Promise.resolve();
    if (this.loading) return this.loading;
    const scripts = [
      'prism.js', 'prism-csharp.min.js', 'prism-javascript.min.js', 'prism-typescript.min.js',
      'prism-markup.min.js', 'prism-css.min.js', 'prism-sql.min.js', 'prism-json.min.js',
      'prism-bash.min.js', 'prism-powershell.min.js', 'prism-line-numbers.js', 'mermaid.min.js', 'clipboard.min.js'
    ];
    this.loading = scripts.reduce((chain, name) => chain.then(() => this.loadScript(`/vendor/${name}`)), Promise.resolve())
      .then(() => { this.loaded = true; });
    return this.loading;
  }

  private loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
      if (existing) { existing.dataset['loaded'] === 'true' ? resolve() : existing.addEventListener('load', () => resolve(), { once: true }); return; }
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.addEventListener('load', () => { script.dataset['loaded'] = 'true'; resolve(); }, { once: true });
      script.addEventListener('error', () => reject(new Error(`Could not load lesson library: ${src}`)), { once: true });
      document.head.appendChild(script);
    });
  }
}
