import { ApplicationConfig } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { MARKED_OPTIONS, MERMAID_OPTIONS, MarkedOptions, MarkedRenderer, provideMarkdown } from 'ngx-markdown';
import { Parser } from 'marked';
import { routes } from './app.routes';

function markedOptionsFactory(): MarkedOptions {
  const renderer = new MarkedRenderer();
  const escapeAttribute = (value: string): string => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  renderer.blockquote = ({ tokens }) => {
    const rendered = Parser.parse(tokens);
    const match = rendered.match(/^\s*<p>\s*\[!(TIP|WARNING|IMPORTANT)\]\s*(?:<br\s*\/?>)?/i);
    if (!match) return `<blockquote>${rendered}</blockquote>`;
    const type = match[1].toLowerCase();
    const body = rendered.replace(match[0], '<p>').replace(/<p>\s*<\/p>/g, '');
    const label = type.charAt(0).toUpperCase() + type.slice(1);
    return `<aside class="lesson-callout lesson-callout--${type}" role="note"><div class="lesson-callout__label">${label}</div>${body}</aside>`;
  };
  renderer.html = ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  renderer.image = ({ href, title, text }) => {
    const src = /^(https:\/\/|assets\/)/i.test(href) ? href : '';
    const titleAttribute = title ? ` title="${escapeAttribute(title)}"` : '';
    const imageClass = src.startsWith('assets/visuals/gym/open/') ? ' class="lesson-exercise-frame"' : '';
    return `<img src="${escapeAttribute(src)}" alt="${escapeAttribute(text)}" loading="lazy" decoding="async"${imageClass}${titleAttribute}>`;
  };
  renderer.link = ({ href, title, tokens }) => {
    const linkText = Parser.parseInline(tokens);
    const candidate = href ?? '#';
    const safeHref = /^(https?:|mailto:|\/|#|\.\/)/i.test(candidate) ? candidate : '#';
    const isExternal = safeHref.startsWith('http://') || safeHref.startsWith('https://');
    const titleAttribute = title ? ` title=\"${title.replace(/\"/g, '&quot;')}\"` : '';
    const externalAttributes = isExternal ? ' target=\"_blank\" rel=\"noopener noreferrer\"' : '';
    return `<a href=\"${escapeAttribute(safeHref)}\"${titleAttribute}${externalAttributes}>${linkText}</a>`;
  };
  return { renderer, gfm: true, breaks: false, pedantic: false };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter(routes, withHashLocation(), withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })),
    provideMarkdown({
      loader: HttpClient,
      markedOptions: { provide: MARKED_OPTIONS, useFactory: markedOptionsFactory },
      mermaidOptions: {
        provide: MERMAID_OPTIONS,
        useValue: {
          darkMode: true,
          theme: 'dark',
          look: 'classic',
          themeVariables: {
            background: '#111017', primaryColor: '#2b1827', primaryTextColor: '#f6eaf0',
            primaryBorderColor: '#d94b83', lineColor: '#b9658e', secondaryColor: '#1a1721',
            tertiaryColor: '#211a2a', fontFamily: 'DM Sans, sans-serif'
          }
        }
      }
    })
  ]
};
