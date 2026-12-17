import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PlatformService } from '../../core/services/platform.service';
import { COMPANY_INFO } from '../../data/company.data';
import { MAIN_NAVIGATION } from '../../data/navigation.data';
import { BrandEmblemComponent } from '../../shared/components/brand-emblem.component';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'vh-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    BrandEmblemComponent,
    IconComponent,
    MagneticDirective
  ],
  template: `
    <header class="site-header" [class.is-scrolled]="scrolled()">
      <div class="header-inner">
        <a
          class="brand"
          routerLink="/"
          aria-label="Valhalla Software Technology home"
          (click)="closeMenu()"
        >
          <vh-brand-emblem [size]="34" />
          <span class="brand-copy">
            <strong>{{ company.wordmarkDisplay }}</strong>
            <small>{{ company.subtitle }}</small>
          </span>
        </a>

        <nav class="main-nav" aria-label="Main navigation">
          @for (item of navigation; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="is-active"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="header-actions">
          <a class="header-cta" routerLink="/contact" vhMagnetic>
            <span>LET'S BUILD</span>
            <vh-icon name="arrow-up-right" [size]="14" />
          </a>

          <button
            class="menu-toggle"
            type="button"
            [class.is-open]="menuOpen()"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="vh-mobile-drawer"
            aria-label="Toggle navigation menu"
            (click)="toggleMenu()"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      @if (menuOpen()) {
        <nav
          id="vh-mobile-drawer"
          class="mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div class="mobile-links">
            @for (item of navigation; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="is-active"
                [routerLinkActiveOptions]="{ exact: !!item.exact }"
                (click)="closeMenu()"
              >
                <span class="mobile-index">0{{ $index + 1 }}</span>
                <span>{{ item.label }}</span>
              </a>
            }
          </div>
          <a class="vh-btn-primary mobile-cta" routerLink="/contact" (click)="closeMenu()">
            <span>LET'S BUILD</span>
            <vh-icon name="arrow-up-right" [size]="15" />
          </a>
        </nav>
      }
    </header>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;
    @use 'mixins/effects' as *;

    .site-header {
      position: fixed;
      inset: 0 0 auto;
      z-index: $z-header;
      border-bottom: 1px solid transparent;
      transition:
        background-color 0.35s ease,
        border-color 0.35s ease,
        backdrop-filter 0.35s ease;

      &.is-scrolled {
        background: rgba(5, 7, 10, 0.82);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-color: rgba(210, 224, 240, 0.1);
      }
    }

    .header-inner {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 2rem;
      width: min(1480px, 100%);
      margin-inline: auto;
      padding: 1.15rem clamp(1.25rem, 3.5vw, 3.5rem);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.85rem;
      min-width: 0;
    }

    .brand-copy {
      display: grid;
      gap: 0.18rem;

      strong {
        font-family: $font-display;
        font-size: 0.92rem;
        font-weight: 500;
        letter-spacing: 0.34em;
        color: $color-white;
        white-space: nowrap;
      }

      small {
        font-family: $font-mono;
        font-size: 0.48rem;
        letter-spacing: 0.24em;
        color: $color-muted;
        white-space: nowrap;
      }
    }

    .main-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(1rem, 2vw, 2.2rem);

      a {
        position: relative;
        padding-block: 0.35rem;
        font-family: $font-mono;
        font-size: 0.62rem;
        font-weight: 500;
        letter-spacing: 0.16em;
        color: rgba(212, 220, 230, 0.66);
        transition: color 0.25s ease;
        white-space: nowrap;

        &::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 1px;
          background: $color-ice;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }

        &:hover,
        &.is-active {
          color: $color-white;
        }

        &.is-active::after {
          transform: scaleX(1);
        }
      }
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }

    .header-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.72rem 1.15rem;
      border: 1px solid rgba(255, 255, 255, 0.34);
      background: rgba(8, 14, 23, 0.35);
      font-family: $font-mono;
      font-size: 0.6rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      color: $color-white;
      white-space: nowrap;
      transition:
        background-color 0.28s ease,
        border-color 0.28s ease,
        box-shadow 0.28s ease;

      &:hover {
        background: rgba(139, 207, 255, 0.12);
        border-color: $color-ice;
        box-shadow: 0 0 22px rgba(139, 207, 255, 0.18);
      }
    }

    .menu-toggle {
      display: none;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 1px solid $color-border;
      background: rgba(11, 20, 32, 0.65);
      place-content: center;
      gap: 6px;
      cursor: pointer;

      span {
        display: block;
        width: 18px;
        height: 1.5px;
        background: $color-white;
        transition: transform 0.25s ease, opacity 0.25s ease;
      }

      &.is-open span:first-child {
        transform: translateY(3.75px) rotate(45deg);
      }

      &.is-open span:last-child {
        transform: translateY(-3.75px) rotate(-45deg);
      }
    }

    .mobile-drawer {
      display: none;
    }

    @media (max-width: $bp-tablet) {
      .header-inner {
        grid-template-columns: 1fr auto;
      }

      .main-nav {
        display: none;
      }

      .menu-toggle {
        display: grid;
      }

      .mobile-drawer {
        display: grid;
        gap: 1.5rem;
        padding: 1.5rem clamp(1.25rem, 5vw, 2.5rem) 2rem;
        background: rgba(5, 7, 10, 0.96);
        border-top: 1px solid $color-border;
        border-bottom: 1px solid $color-border;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        animation: drawerSlide 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .mobile-links {
        display: grid;
        gap: 0.25rem;

        a {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 0;
          border-bottom: 1px solid rgba(210, 224, 240, 0.08);
          font-family: $font-mono;
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          color: $color-silver;

          &.is-active {
            color: $color-ice;
          }
        }
      }

      .mobile-index {
        font-size: 0.62rem;
        color: $color-subtle;
      }

      .mobile-cta {
        width: 100%;
      }
    }

    @media (max-width: $bp-small) {
      .brand-copy strong {
        font-size: 0.78rem;
        letter-spacing: 0.24em;
      }

      .brand-copy small {
        display: none;
      }

      .header-cta {
        display: none;
      }
    }

    @keyframes drawerSlide {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly company = COMPANY_INFO;
  readonly navigation = MAIN_NAVIGATION;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!this.platform.isBrowser) {
        return;
      }
      const onScroll = (): void => this.scrolled.set(window.scrollY > 24);
      const onKeyDown = (event: KeyboardEvent): void => {
        if (event.key === 'Escape' && this.menuOpen()) {
          this.menuOpen.set(false);
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('keydown', onKeyDown);
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('keydown', onKeyDown);
      });
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
