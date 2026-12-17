import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { PRODUCTS } from '../../data/domain.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-products',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, MagneticDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>PRODUCTS &amp; LABS</span>
        </p>
        <h1 class="page-hero-title">
          Ideas evolving into<br><em>independent platforms.</em>
        </h1>
        <p class="section-lead hero-lead">
          Internal architectural blueprints and product concepts currently under exploration.
          Commercial availability and release roadmaps will be announced here as products mature.
        </p>
      </div>
    </section>

    <section class="section-pad products-body">
      <div class="container">
        <div class="products-grid" vhReveal="stagger">
          @for (product of products; track product.id) {
            <article class="product-card" vhTiltSpotlight [tiltIntensity]="5" [tiltLift]="6">
              <div class="prod-meta">
                <span class="prod-code">{{ product.code }}</span>
                <span class="prod-stage">{{ product.stage }}</span>
              </div>
              <h2>{{ product.name }}</h2>
              <p class="prod-tagline">{{ product.tagline }}</p>
              <p class="prod-desc">{{ product.description }}</p>
              <ul class="prod-focus">
                @for (area of product.focusAreas; track area) {
                  <li>{{ area }}</li>
                }
              </ul>
            </article>
          }
        </div>

        <div class="products-note" vhReveal="fade-up">
          <p>Interested in early technical briefings or custom internal platform engineering?</p>
          <a class="vh-btn-outline" routerLink="/contact" vhMagnetic>
            <span>REQUEST A BRIEFING</span>
            <vh-icon name="arrow-up-right" [size]="14" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;
    @use 'mixins/effects' as *;

    .hero-lead {
      max-width: 58ch;
    }

    .products-body {
      background: $color-void;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .product-card {
      @include architectural-card;
      padding: clamp(2rem, 3.5vw, 2.75rem);
      display: grid;
      gap: 1rem;

      h2 {
        margin: 0.4rem 0 0;
        font-family: $font-display;
        font-size: 1.6rem;
        font-weight: 500;
      }
    }

    .prod-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .prod-code {
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.2em;
      color: $color-subtle;
    }

    .prod-stage {
      padding: 0.3rem 0.65rem;
      border: 1px solid rgba(139, 207, 255, 0.35);
      font-family: $font-mono;
      font-size: 0.56rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: $color-ice;
    }

    .prod-tagline {
      margin: 0;
      color: $color-silver;
      font-size: 0.96rem;
      line-height: 1.6;
    }

    .prod-desc {
      margin: 0;
      color: $color-muted;
      font-size: 0.88rem;
      line-height: 1.72;
    }

    .prod-focus {
      list-style: none;
      margin: 0.5rem 0 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;

      li {
        padding: 0.35rem 0.7rem;
        border: 1px solid $color-border;
        font-family: $font-mono;
        font-size: 0.6rem;
        color: $color-silver;
      }
    }

    .products-note {
      margin-top: 3rem;
      padding: 1.75rem 2rem;
      border: 1px solid $color-border;
      background: rgba(13, 23, 36, 0.45);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1.25rem;

      p {
        margin: 0;
        color: $color-silver;
        font-size: 0.94rem;
      }
    }

    @media (max-width: $bp-tablet) {
      .products-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Products implements OnInit {
  private readonly seo = inject(SeoService);
  readonly products = PRODUCTS;

  ngOnInit(): void {
    this.seo.update({
      title: 'Products | Valhalla Software Technology',
      description:
        'Architectural previews and product concepts in development at Valhalla Software Technology.',
      path: '/products'
    });
  }
}
