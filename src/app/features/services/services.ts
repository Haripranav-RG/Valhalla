import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../data/services.data';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-services',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>CAPABILITIES</span>
        </p>
        <h1 class="page-hero-title">
          Engineering for<br><em>what comes next.</em>
        </h1>
        <p class="section-lead hero-lead">
          Eight core engineering and technology disciplines structured to support modern platforms
          from initial architecture to resilient production operations.
        </p>

        <div class="filter-bar" role="tablist" aria-label="Filter capabilities by category">
          @for (cat of categories; track cat) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedCategory() === cat"
              class="filter-pill"
              [class.is-active]="selectedCategory() === cat"
              (click)="selectedCategory.set(cat)"
            >
              {{ cat }}
            </button>
          }
        </div>
      </div>
    </section>

    <section class="section-pad services-list-section">
      <div class="container">
        <div class="services-matrix" vhReveal="stagger">
          @for (service of filteredServices(); track service.id; let i = $index) {
            <a
              class="capability-card"
              [routerLink]="service.route"
              vhTiltSpotlight
              [tiltIntensity]="5"
              [tiltLift]="7"
            >
              <div class="cap-header">
                <span class="cap-category">{{ service.category }}</span>
                <vh-icon [name]="service.icon" [size]="20" />
              </div>

              <h2>{{ service.title }}</h2>
              <p>{{ service.description }}</p>

              <ul class="cap-techs">
                @for (tech of service.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>

              <span class="cap-link">
                <span>VIEW ARCHITECTURE &amp; SCOPE</span>
                <vh-icon name="arrow-up-right" [size]="14" />
              </span>
            </a>
          }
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
      max-width: 56ch;
    }

    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: 2.5rem;
    }

    .filter-pill {
      padding: 0.55rem 1rem;
      border: 1px solid $color-border;
      background: rgba(11, 20, 32, 0.55);
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.16em;
      color: $color-muted;
      cursor: pointer;
      transition: border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease;

      &:hover,
      &.is-active {
        border-color: $color-ice;
        color: $color-white;
        background: rgba(139, 207, 255, 0.14);
      }
    }

    .services-list-section {
      background: $color-void;
    }

    .services-matrix {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.35rem;
    }

    .capability-card {
      @include architectural-card;
      padding: clamp(1.75rem, 3vw, 2.4rem);
      display: flex;
      flex-direction: column;
      gap: 1rem;

      &:hover {
        border-color: rgba(139, 207, 255, 0.52);

        .cap-link {
          gap: 0.9rem;
          color: $color-ice-bright;
        }
      }

      h2 {
        margin: 0.25rem 0 0;
        font-family: $font-display;
        font-size: clamp(1.35rem, 2.2vw, 1.75rem);
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.9rem;
        line-height: 1.72;
        flex: 1;
      }
    }

    .cap-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $color-ice;
    }

    .cap-category {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    .cap-techs {
      list-style: none;
      margin: 0.4rem 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;

      li {
        padding: 0.3rem 0.6rem;
        border: 1px solid rgba(210, 224, 240, 0.14);
        font-family: $font-mono;
        font-size: 0.6rem;
        color: $color-silver;
      }
    }

    .cap-link {
      margin-top: 0.5rem;
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.16em;
      color: $color-ice;
      transition: gap 0.25s ease, color 0.25s ease;
    }

    @media (max-width: $bp-tablet) {
      .services-matrix {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Services implements OnInit {
  private readonly seo = inject(SeoService);

  readonly allServices = SERVICES;
  readonly categories = ['ALL', ...new Set(SERVICES.map((s) => s.category))];
  readonly selectedCategory = signal<string>('ALL');

  readonly filteredServices = computed(() => {
    const selected = this.selectedCategory();
    if (selected === 'ALL') {
      return this.allServices;
    }
    return this.allServices.filter((service) => service.category === selected);
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Services | Valhalla Software Technology',
      description:
        'Explore Valhalla Software Technology capabilities across software engineering, AI, web & mobile platforms, cloud, DevOps, and consulting.',
      path: '/services'
    });
  }
}
