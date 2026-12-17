import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoPayload {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly type?: 'website' | 'article';
}

const SITE_ORIGIN = 'https://valhallasofttech.example';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(payload: SeoPayload): void {
    const cleanPath = payload.path.startsWith('/') ? payload.path : `/${payload.path}`;
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '' : cleanPath}`;

    this.title.setTitle(payload.title);
    this.meta.updateTag({ name: 'description', content: payload.description });
    this.meta.updateTag({ property: 'og:type', content: payload.type ?? 'website' });
    this.meta.updateTag({ property: 'og:title', content: payload.title });
    this.meta.updateTag({ property: 'og:description', content: payload.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: payload.title });
    this.meta.updateTag({ name: 'twitter:description', content: payload.description });

    this.setCanonicalLink(canonicalUrl);
    this.ensureOrganizationSchema();
  }

  private setCanonicalLink(href: string): void {
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private ensureOrganizationSchema(): void {
    if (this.doc.getElementById('vh-org-schema')) {
      return;
    }
    const script = this.doc.createElement('script');
    script.id = 'vh-org-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Valhalla Software Technology',
      slogan: 'Innovate. Build. Ascend.',
      description:
        'Software engineering, artificial intelligence systems, cloud infrastructure, and enterprise digital platforms.',
      url: SITE_ORIGIN
    });
    this.doc.head.appendChild(script);
  }
}
