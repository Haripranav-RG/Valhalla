import { RenderMode, ServerRoute } from '@angular/ssr';
import { INSIGHTS } from './data/domain.data';
import { PROJECTS } from './data/projects.data';
import { SERVICES } from './data/services.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return SERVICES.map((service) => ({ slug: service.slug }));
    }
  },
  {
    path: 'work/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PROJECTS.map((project) => ({ slug: project.slug }));
    }
  },
  {
    path: 'insights/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return INSIGHTS.map((article) => ({ slug: article.slug }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
