import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { INSIGHTS } from '../../data/domain.data';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-insights',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>INSIGHTS</span>
        </p>
        <h1 class="page-hero-title">
          Engineering notes<br>worth <em>reading deeply.</em>
        </h1>
        <p class="section-lead hero-lead">
          Editorial drafts exploring software architecture, applied artificial intelligence,
          and spatial web performance.
        </p>

        <div class="filter-bar" role="tablist" aria-label="Filter insights by topic">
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

    <section class="section-pad insights-body">
      <div class="container">
        <div class="insights-grid" vhReveal="stagger">
          @for (article of filteredArticles(); track article.id) {
            <a
              class="insight-card"
              [routerLink]="['/insights', article.slug]"
              vhTiltSpotlight
              [tiltIntensity]="5"
              [tiltLift]="6"
            >
              <div class="insight-meta">
                <span>{{ article.category }}</span>
                <span>{{ article.readTime }}</span>
              </div>

              <h2>{{ article.title }}</h2>
              <p>{{ article.excerpt }}</p>

              <div class="insight-footer">
                <span class="draft-tag">{{ article.statusLabel }}</span>
                <span class="read-more">
                  <span>READ ARTICLE</span>
                  <vh-icon name="arrow-up-right" [size]="14" />
                </span>
              </div>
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
      margin-top: 2.25rem;
    }

    .filter-pill {
      padding: 0.55rem 1rem;
      border: 1px solid $color-border;
      background: rgba(11, 20, 32, 0.55);
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.14em;
      color: $color-muted;
      cursor: pointer;

      &:hover,
      &.is-active {
        border-color: $color-ice;
        color: $color-white;
        background: rgba(139, 207, 255, 0.14);
      }
    }

    .insights-body {
      background: $color-void;
    }

    .insights-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.35rem;
    }

    .insight-card {
      @include architectural-card;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;

      &:hover {
        border-color: rgba(139, 207, 255, 0.52);

        .read-more {
          gap: 0.8rem;
          color: $color-ice-bright;
        }
      }

      h2 {
        margin: 0.25rem 0 0;
        font-family: $font-display;
        font-size: 1.3rem;
        font-weight: 500;
        line-height: 1.3;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.88rem;
        line-height: 1.72;
        flex: 1;
      }
    }

    .insight-meta {
      display: flex;
      justify-content: space-between;
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.16em;
      color: $color-ice;
    }

    .insight-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid rgba(210, 224, 240, 0.08);
    }

    .draft-tag {
      font-family: $font-mono;
      font-size: 0.55rem;
      letter-spacing: 0.14em;
      color: $color-subtle;
    }

    .read-more {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.14em;
      color: $color-ice;
      transition: gap 0.25s ease, color 0.25s ease;
    }

    @media (max-width: $bp-tablet) {
      .insights-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Insights implements OnInit {
  private readonly seo = inject(SeoService);

  readonly allArticles = INSIGHTS;
  readonly categories = ['ALL', ...new Set(INSIGHTS.map((a) => a.category))];
  readonly selectedCategory = signal<string>('ALL');

  readonly filteredArticles = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'ALL') {
      return this.allArticles;
    }
    return this.allArticles.filter((article) => article.category === cat);
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Insights | Valhalla Software Technology',
      description:
        'Engineering perspectives on web architecture, applied AI systems, and long-term software maintainability.',
      path: '/insights'
    });
  }
}
