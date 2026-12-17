import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  output,
  signal
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlatformService } from '../../../core/services/platform.service';
import { COMPANY_INFO } from '../../../data/company.data';
import { ECOSYSTEM_PLATFORMS } from '../../../data/technologies.data';
import { HeroScene } from '../../../graphics/hero-scene/hero-scene';
import { BrandEmblemComponent } from '../../../shared/components/brand-emblem.component';
import { IconComponent } from '../../../shared/components/icon.component';
import { TechLogoComponent } from '../../../shared/components/tech-logo.component';
import { MagneticDirective } from '../../../shared/directives/magnetic.directive';

@Component({
  selector: 'vh-hero-section',
  standalone: true,
  imports: [
    RouterLink,
    HeroScene,
    BrandEmblemComponent,
    IconComponent,
    TechLogoComponent,
    MagneticDirective
  ],
  template: `
    <section class="hero section-shell" aria-label="Valhalla Software Technology Hero">
      <vh-hero-scene />
      <div class="hero-vignette" aria-hidden="true"></div>

      <!-- Left Architectural Section Rail (01 - 04) -->
      <aside class="hero-rail" aria-label="Homepage section index">
        @for (item of railTargets; track item.code) {
          <button
            type="button"
            class="rail-item"
            [class.is-active]="activeRail() === item.code"
            (click)="navigateSection.emit(item.targetId)"
            [attr.aria-label]="'Jump to section ' + item.code + ' ' + item.label"
          >
            <span>{{ item.code }}</span>
            <i class="rail-tick" aria-hidden="true"></i>
          </button>
        }
      </aside>

      <!-- Center Monumental Composition -->
      <div class="hero-center">
        <div class="hero-emblem-wrap">
          <vh-brand-emblem [size]="112" variant="monolith" [animated]="true" />
        </div>

        <p class="hero-philosophy">{{ company.philosophy }}</p>
        <span class="diamond-glyph hero-diamond" aria-hidden="true"></span>

        <h1 class="hero-wordmark">{{ company.wordmarkDisplay }}</h1>
        <p class="hero-statement">{{ company.heroStatement }}</p>
        <p class="hero-description">{{ company.heroDescription }}</p>

        <div class="hero-cta-group">
          <a class="hero-primary-link" routerLink="/work" vhMagnetic>
            <span>EXPLORE OUR WORK</span>
            <span class="long-arrow" aria-hidden="true">
              <span class="arrow-shaft"></span>
              <vh-icon name="arrow-right" [size]="15" />
            </span>
          </a>

          <a class="hero-secondary-link" routerLink="/contact" vhMagnetic>
            <span>LET'S BUILD</span>
            <vh-icon name="arrow-up-right" [size]="14" />
          </a>
        </div>
      </div>

      <!-- Bottom Ecosystem Strip & Pillars -->
      <div class="hero-footer-zone">
        <div
          class="ecosystem-strip"
          aria-label="Modern cloud and software ecosystem platforms we engineer for (not official partnerships)"
        >
          @for (platform of platforms; track platform.id) {
            <vh-tech-logo [id]="platform.id" [name]="platform.name" />
          }
        </div>

        <div class="hero-bottom-divider" aria-hidden="true"></div>

        <div class="hero-pillars">
          @for (pillar of company.heroPillars; track pillar) {
            <span class="pillar-item">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>{{ pillar }}</span>
            </span>
          }
        </div>
      </div>

      <!-- Bottom Right Scroll Cue & Circular Crest -->
      <button
        type="button"
        class="scroll-discover"
        (click)="navigateSection.emit('intro')"
        aria-label="Scroll to discover Valhalla Software Technology"
      >
        <span class="scroll-label">SCROLL TO DISCOVER</span>
        <span class="scroll-stem" aria-hidden="true"></span>
        <span class="scroll-badge" aria-hidden="true">
          <vh-brand-emblem [size]="20" />
        </span>
      </button>
    </section>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;

    .hero {
      position: relative;
      min-height: 100svh;
      display: grid;
      grid-template-rows: 1fr auto;
      align-items: center;
      justify-items: center;
      padding: 6.25rem clamp(1.25rem, 4vw, 4rem) 1.5rem;
      overflow: hidden;
      background-color: $color-void;
    }

    .hero-vignette {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        linear-gradient(90deg, rgba(4, 6, 10, 0.78) 0%, transparent 22%, transparent 78%, rgba(4, 6, 10, 0.78) 100%),
        linear-gradient(180deg, rgba(5, 7, 10, 0.42) 0%, transparent 20%, transparent 66%, rgba(5, 7, 10, 0.94) 94%, $color-void 100%);
    }

    .hero-rail {
      position: absolute;
      left: clamp(1rem, 2.6vw, 2.75rem);
      top: 47%;
      transform: translateY(-50%);
      z-index: $z-rail;
      display: grid;
      gap: 1.45rem;
    }

    .rail-item {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.15rem 0;
      border: 0;
      background: transparent;
      font-family: $font-mono;
      font-size: 0.65rem;
      letter-spacing: 0.14em;
      color: rgba(154, 168, 184, 0.56);
      cursor: pointer;
      transition: color 0.25s ease;

      &:hover,
      &.is-active {
        color: $color-white;
      }

      .rail-tick {
        display: block;
        width: 0;
        height: 1px;
        background: $color-ice;
        box-shadow: 0 0 10px rgba(139, 207, 255, 0.85);
        transition: width 0.3s ease;
      }

      &.is-active .rail-tick {
        width: 24px;
      }
    }

    .hero-center {
      position: relative;
      z-index: $z-content;
      width: min(860px, 92vw);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-bottom: 1.5rem;
      animation: heroReveal 1s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    .hero-emblem-wrap {
      margin-bottom: 0.75rem;
    }

    .hero-philosophy {
      margin: 0;
      font-family: $font-mono;
      font-size: 0.66rem;
      letter-spacing: 0.32em;
      color: rgba(236, 243, 250, 0.9);
      text-shadow: 0 2px 16px rgba(0, 0, 0, 0.7);
    }

    .hero-diamond {
      margin-top: 0.85rem;
    }

    .hero-wordmark {
      margin: 1.1rem 0 0.75rem;
      padding-left: 0.32em;
      font-family: $font-display;
      font-size: clamp(2.35rem, 6.2vw, 5.2rem);
      font-weight: 500;
      line-height: 1;
      letter-spacing: 0.32em;
      color: $color-white;
      text-shadow: 0 8px 36px rgba(0, 0, 0, 0.55);
      white-space: nowrap;
    }

    .hero-statement {
      margin: 0;
      font-family: $font-mono;
      font-size: clamp(0.58rem, 0.9vw, 0.74rem);
      letter-spacing: 0.28em;
      color: rgba(226, 234, 244, 0.88);
    }

    .hero-description {
      max-width: 530px;
      margin: 1.15rem auto 1.75rem;
      font-size: clamp(0.84rem, 1.02vw, 0.94rem);
      line-height: 1.72;
      color: rgba(204, 215, 228, 0.82);
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.75);
    }

    .hero-cta-group {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 1.65rem;
    }

    .hero-primary-link {
      display: inline-flex;
      align-items: center;
      gap: 0.9rem;
      padding: 0.55rem 0.2rem;
      font-family: $font-mono;
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      color: $color-white;
      transition: color 0.25s ease;

      .long-arrow {
        display: inline-flex;
        align-items: center;
        color: $color-silver;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
      }

      .arrow-shaft {
        display: block;
        width: 24px;
        height: 1px;
        margin-right: -4px;
        background: currentColor;
        transition: width 0.28s ease;
      }

      &:hover {
        color: $color-ice-bright;

        .long-arrow {
          color: $color-ice;
          transform: translateX(4px);
        }

        .arrow-shaft {
          width: 32px;
        }
      }
    }

    .hero-secondary-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.55rem 0.95rem;
      border: 1px solid rgba(210, 224, 240, 0.22);
      background: rgba(8, 14, 23, 0.52);
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.16em;
      color: $color-silver;
      transition: border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease;

      &:hover {
        border-color: $color-ice;
        color: $color-white;
        background: rgba(139, 207, 255, 0.12);
      }
    }

    .hero-footer-zone {
      position: relative;
      z-index: $z-content;
      width: min(1160px, 100%);
      display: grid;
      gap: 1.05rem;
      padding-top: 1.25rem;
    }

    .ecosystem-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 1.25rem clamp(1.5rem, 3.8vw, 3.6rem);
    }

    .hero-bottom-divider {
      width: 100%;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(210, 224, 240, 0.16) 15%,
        rgba(210, 224, 240, 0.24) 50%,
        rgba(210, 224, 240, 0.16) 85%,
        transparent 100%
      );
    }

    .hero-pillars {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0.85rem clamp(1.5rem, 5vw, 5.5rem);
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.2em;
      color: rgba(182, 196, 212, 0.82);
    }

    .pillar-item {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
    }

    .scroll-discover {
      position: absolute;
      right: clamp(1rem, 3vw, 3rem);
      bottom: 1.1rem;
      z-index: $z-rail;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.55rem;
      padding: 0.25rem;
      border: 0;
      background: transparent;
      color: rgba(182, 196, 212, 0.78);
      cursor: pointer;
      transition: color 0.25s ease;

      &:hover {
        color: $color-white;

        .scroll-badge {
          border-color: $color-ice;
          box-shadow: 0 0 18px rgba(139, 207, 255, 0.35);
        }
      }
    }

    .scroll-label {
      font-family: $font-mono;
      font-size: 0.52rem;
      letter-spacing: 0.2em;
      white-space: nowrap;
    }

    .scroll-stem {
      width: 1px;
      height: 36px;
      background: linear-gradient(180deg, rgba(139, 207, 255, 0.75), rgba(139, 207, 255, 0.15));
    }

    .scroll-badge {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      border: 1px solid rgba(210, 224, 240, 0.26);
      background: radial-gradient(circle at center, rgba(22, 36, 52, 0.92), rgba(5, 7, 10, 0.96));
      box-shadow: 0 0 22px rgba(0, 0, 0, 0.8);
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }

    @media (max-width: $bp-tablet) {
      .hero-rail,
      .scroll-discover {
        display: none;
      }

      .hero-wordmark {
        letter-spacing: 0.22em;
        padding-left: 0.22em;
      }
    }

    @media (max-width: $bp-mobile) {
      .hero {
        min-height: 760px;
        padding-top: 5.5rem;
        padding-bottom: 1.75rem;
      }

      .hero-emblem-wrap :global(svg) {
        width: 78px;
        height: 78px;
      }

      .hero-wordmark {
        font-size: clamp(1.8rem, 8.8vw, 3rem);
        letter-spacing: 0.16em;
        padding-left: 0.16em;
      }

      .hero-statement {
        letter-spacing: 0.16em;
        line-height: 1.7;
      }

      .ecosystem-strip {
        gap: 0.9rem 1.35rem;
      }

      .hero-pillars {
        gap: 0.65rem 1.25rem;
        font-size: 0.52rem;
      }
    }

    @keyframes heroReveal {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly navigateSection = output<string>();

  readonly company = COMPANY_INFO;
  readonly platforms = ECOSYSTEM_PLATFORMS;
  readonly activeRail = signal<'01' | '02' | '03' | '04'>('01');

  readonly railTargets = [
    { code: '01' as const, label: 'Hero', targetId: 'hero-top' },
    { code: '02' as const, label: 'Capabilities', targetId: 'services' },
    { code: '03' as const, label: 'Technology', targetId: 'ecosystem' },
    { code: '04' as const, label: 'Work', targetId: 'featured-work' }
  ];

  constructor() {
    afterNextRender(() => {
      if (!this.platform.isBrowser) {
        return;
      }
      const sections: Array<{ code: '01' | '02' | '03' | '04'; id: string }> = [
        { code: '01', id: 'hero-top' },
        { code: '02', id: 'services' },
        { code: '03', id: 'ecosystem' },
        { code: '04', id: 'featured-work' }
      ];
      const onScroll = (): void => {
        const y = window.scrollY + window.innerHeight * 0.35;
        let current: '01' | '02' | '03' | '04' = '01';
        for (const s of sections) {
          const el = this.platform.documentRef.getElementById(s.id);
          if (el && el.offsetTop <= y) {
            current = s.code;
          }
        }
        this.activeRail.set(current);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
