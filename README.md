# Valhalla Website — Angular Starter

A content-driven, multi-page Angular foundation for the Valhalla Software Technology corporate website. This starter establishes the visual system, lazy route structure, static prerendering configuration, and a browser-only Three.js hero subsystem.

## Requirements

- Node.js `22.22.3+` in the Node 22 line, or a supported Node 24/26 release compatible with Angular 22.
- npm 10+ (use the npm version bundled with the selected Node release).

> If your existing machine still uses Node `22.12.0`, upgrade first. It is below the Angular 22 supported Node 22 range. See the official [Angular release compatibility policy](https://angular.dev/reference/versions).

## Install and run

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Production build

```bash
npm run build:production
```

The configured build uses Angular hybrid rendering with all public routes prerendered. The generated static browser output can be deployed to static hosting; the generated server entry is available if a future route needs request-time SSR. Validate output paths and host routing before production deployment.

## Project boundaries

- `core`: application-wide contracts and infrastructure.
- `data`: initial content, deliberately separated from templates.
- `features`: route-level pages, loaded lazily.
- `layout`: shared navigation and footer.
- `graphics`: WebGL/Three.js features. Browser-only initialization is deferred until after rendering.
- `styles`: global design tokens and foundational styling.

## Important implementation notes

1. The contact form is client-side validated only. It does not send messages yet. Connect a backend/API, serverless function or trusted form provider before launch. Never place email-provider secrets in browser code.
2. Service descriptions are draft positioning examples, not verified company claims. Replace them with approved company content.
3. The current Three.js scene is a lightweight placeholder demonstrating the integration boundary. The final cinematic architecture, branded emblem and optimized assets are a separate visual-production task.
4. Use `prefers-reduced-motion` and keep a meaningful non-WebGL fallback.
5. Confirm Angular CLI-generated SSR/prerender files and run a clean production build after dependency installation.

## Before production

- Add unit and browser-level tests (Vitest and Playwright).
- Add ESLint configuration and CI checks.
- Add route-specific metadata, canonical URLs, sitemap and robots rules.
- Add real company-approved content, logo assets and portfolio permissions.
- Implement contact delivery, spam protection, privacy notice and retention policy.
- Add error monitoring and analytics with consent/privacy controls as required.
- Run Lighthouse and real-device tests on low/mid-range mobile hardware.
