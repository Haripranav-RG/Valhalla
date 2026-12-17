import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../data/services.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'vh-service-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, MagneticDirective, ScrollRevealDirective],
  template: `
    @if (service(); as current) {
      <section class="inner-hero">
        <div class="container">
          <a class="back-link" routerLink="/services">
            <vh-icon name="chevron-right" [size]="14" />
            <span>ALL CAPABILITIES</span>
          </a>

          <p class="eyebrow detail-eyebrow">
            <span class="diamond-glyph" aria-hidden="true"></span>
            <span>{{ current.category }}</span>
          </p>

          <h1 class="page-hero-title">{{ current.title }}</h1>
          <p class="section-lead hero-summary">{{ current.extendedOverview }}</p>
        </div>
      </section>

      <section class="section-pad detail-body">
        <div class="container detail-grid">
          <div class="detail-main" vhReveal="fade-up">
            <article class="detail-block">
              <h2>Illustrative Deliverables</h2>
              <ul class="bullet-list">
                @for (item of current.deliverables; track item) {
                  <li>
                    <vh-icon name="check" [size]="16" />
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </article>

            <article class="detail-block">
              <h2>Architectural Focus</h2>
              <ul class="bullet-list">
                @for (focus of current.architectureFocus; track focus) {
                  <li>
                    <vh-icon name="layers" [size]="16" />
                    <span>{{ focus }}</span>
                  </li>
                }
              </ul>
            </article>
          </div>

          <aside class="detail-aside" vhReveal="fade-up">
            <div class="aside-card">
              <span class="aside-label">REPRESENTATIVE TECHNOLOGIES</span>
              <div class="tag-cloud">
                @for (tech of current.technologies; track tech) {
                  <span>{{ tech }}</span>
                }
              </div>

              <p class="aside-note">
                Capability specifications above serve as a structured starting baseline and are tailored
                to each engagement's technical constraints.
              </p>

              <a class="vh-btn-primary aside-cta" routerLink="/contact" vhMagnetic>
                <span>DISCUSS THIS CAPABILITY</span>
                <vh-icon name="arrow-up-right" [size]="15" />
              </a>
            </div>
          </aside>
        </div>

        <div class="container sibling-nav">
          <span class="aside-label">OTHER CAPABILITIES</span>
          <div class="sibling-links">
            @for (other of siblingServices(); track other.id) {
              <a [routerLink]="other.route">{{ other.title }} ↗</a>
            }
          </div>
        </div>
      </section>
    } @else {
      <section class="inner-hero">
        <div class="container">
          <h1 class="page-hero-title">Capability not found.</h1>
          <a class="vh-btn-outline" routerLink="/services">RETURN TO SERVICES</a>
        </div>
      </section>
    }
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;
    @use 'mixins/effects' as *;

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin-bottom: 2rem;
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.16em;
      color: $color-muted;

      :global(svg) {
        transform: rotate(180deg);
      }

      &:hover {
        color: $color-ice;
      }
    }

    .detail-eyebrow {
      display: flex;
    }

    .hero-summary {
      max-width: 60ch;
    }

    .detail-body {
      background: $color-void;
    }

    .detail-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      gap: clamp(2rem, 5vw, 4.5rem);
      align-items: start;
    }

    .detail-main {
      display: grid;
      gap: 2.5rem;
    }

    .detail-block {
      @include architectural-card;
      padding: 2rem;

      h2 {
        margin: 0 0 1.25rem;
        font-family: $font-display;
        font-size: 1.35rem;
        font-weight: 500;
      }
    }

    .bullet-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 1rem;

      li {
        display: flex;
        align-items: flex-start;
        gap: 0.85rem;
        color: $color-silver;
        font-size: 0.94rem;
        line-height: 1.65;

        :global(vh-icon) {
          margin-top: 0.2rem;
          color: $color-ice;
        }
      }
    }

    .aside-card {
      @include architectural-card;
      padding: 2rem;
      display: grid;
      gap: 1.25rem;
    }

    .aside-label {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    .tag-cloud {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;

      span {
        padding: 0.4rem 0.72rem;
        border: 1px solid $color-border;
        font-family: $font-mono;
        font-size: 0.64rem;
        color: $color-silver;
      }
    }

    .aside-note {
      margin: 0;
      font-size: 0.82rem;
      line-height: 1.65;
      color: $color-muted;
    }

    .aside-cta {
      width: 100%;
    }

    .sibling-nav {
      margin-top: 4rem;
      padding-top: 2.5rem;
      border-top: 1px solid $color-border;
      display: grid;
      gap: 1.25rem;
    }

    .sibling-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;

      a {
        padding: 0.65rem 1rem;
        border: 1px solid $color-border;
        font-family: $font-mono;
        font-size: 0.62rem;
        letter-spacing: 0.12em;
        color: $color-silver;
        transition: border-color 0.25s ease, color 0.25s ease;

        &:hover {
          border-color: $color-ice;
          color: $color-white;
        }
      }
    }

    @media (max-width: $bp-tablet) {
      .detail-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServiceDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly service = computed(() =>
    SERVICES.find((item) => item.slug === this.slug())
  );

  readonly siblingServices = computed(() =>
    SERVICES.filter((item) => item.slug !== this.slug()).slice(0, 4)
  );

  constructor() {
    effect(() => {
      const current = this.service();
      if (current) {
        this.seo.update({
          title: `${current.title} | Services | Valhalla`,
          description: current.description,
          path: current.route
        });
      }
    });
  }
}
