import '@angular/compiler';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { routes } from './app.routes';
import { serverRoutes } from './app.routes.server';
import { COMPANY_INFO } from './data/company.data';
import { INSIGHTS } from './data/domain.data';
import { FOOTER_LINK_GROUPS, MAIN_NAVIGATION } from './data/navigation.data';
import { PROJECTS } from './data/projects.data';
import { SERVICES } from './data/services.data';
import { ECOSYSTEM_PLATFORMS, TECHNOLOGY_CATEGORIES } from './data/technologies.data';

describe('Valhalla Website Architecture & Route Verification', () => {
  it('defines all 14 required application routes plus wildcard redirect', () => {
    const paths = routes.map((r) => r.path);
    expect(paths).toEqual([
      '',
      'about',
      'services',
      'services/:slug',
      'solutions',
      'products',
      'work',
      'work/:slug',
      'insights',
      'insights/:slug',
      'careers',
      'contact',
      'privacy-policy',
      'terms-and-conditions',
      '**'
    ]);
  });

  it('configures getPrerenderParams for every parameterized SSR route', async () => {
    const paramRoutes = serverRoutes.filter((r) => r.path.includes(':'));
    expect(paramRoutes.map((r) => r.path)).toEqual([
      'services/:slug',
      'work/:slug',
      'insights/:slug'
    ]);

    for (const sr of paramRoutes) {
      expect('getPrerenderParams' in sr && typeof sr.getPrerenderParams).toBe('function');
      if ('getPrerenderParams' in sr && sr.getPrerenderParams) {
        const params = await sr.getPrerenderParams();
        expect(params.length).toBeGreaterThan(0);
      }
    }
  });

  it('provides all 8 service capabilities with unique slugs and matching routes', () => {
    expect(SERVICES.length).toBe(8);
    const slugs = new Set(SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(8);
    for (const service of SERVICES) {
      expect(service.route).toBe(`/services/${service.slug}`);
      expect(service.deliverables.length).toBeGreaterThan(0);
    }
  });

  it('marks every portfolio entry explicitly as a demonstration case study', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(3);
    for (const project of PROJECTS) {
      expect(project.classification).toBe('DEMONSTRATION CASE STUDY');
      expect(project.route).toBe(`/work/${project.slug}`);
    }
  });

  it('defines unique slugs for all insights articles', () => {
    const slugs = new Set(INSIGHTS.map((a) => a.slug));
    expect(slugs.size).toBe(INSIGHTS.length);
  });

  it('contains expected brand philosophy, ecosystem strip, and 6 engineering principles', () => {
    expect(COMPANY_INFO.philosophy).toBe('INNOVATE. BUILD. ASCEND.');
    expect(COMPANY_INFO.engineeringPrinciples.length).toBe(6);
    expect(ECOSYSTEM_PLATFORMS.length).toBe(7);
    expect(TECHNOLOGY_CATEGORIES.length).toBe(6);
  });

  it('keeps main navigation, footer links, and sitemap.xml aligned with defined routes', () => {
    const staticRouteSet = new Set(
      routes
        .map((r) => r.path ?? '')
        .filter((p) => !p.includes(':') && p !== '**')
        .map((p) => `/${p}`)
    );
    const dynamicRouteSet = new Set([
      ...SERVICES.map((s) => s.route),
      ...PROJECTS.map((p) => p.route),
      ...INSIGHTS.map((a) => `/insights/${a.slug}`)
    ]);

    for (const nav of MAIN_NAVIGATION) {
      expect(staticRouteSet.has(nav.path)).toBe(true);
    }
    for (const group of FOOTER_LINK_GROUPS) {
      for (const link of group.links) {
        expect(staticRouteSet.has(link.path) || dynamicRouteSet.has(link.path)).toBe(true);
      }
    }

    const sitemap = fs.readFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
    for (const p of [...staticRouteSet, ...dynamicRouteSet]) {
      expect(sitemap).toContain(`https://valhallasofttech.example${p}</loc>`);
    }
  });
});
