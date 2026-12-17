import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { PROJECTS } from '../../data/projects.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'vh-work-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, MagneticDirective, ScrollRevealDirective],
  template: `
    @if (project(); as item) {
      <section class="inner-hero">
        <div class="container">
          <a class="back-link" routerLink="/work">
            <vh-icon name="chevron-right" [size]="14" />
            <span>ALL CASE STUDIES</span>
          </a>

          <div class="case-badges">
            <span class="demo-badge">{{ item.classification }}</span>
            <span class="industry-tag">{{ item.industry }}</span>
          </div>

          <h1 class="page-hero-title">{{ item.name }}</h1>
          <p class="section-lead hero-summary">{{ item.shortDescription }}</p>
        </div>
      </section>

      <section class="section-pad case-body">
        <div class="container case-grid">
          <div class="case-main" vhReveal="fade-up">
            <article class="case-section">
              <h2>Problem Context</h2>
              <p>{{ item.challenge }}</p>
            </article>

            <article class="case-section">
              <h2>Architectural Approach</h2>
              <p>{{ item.architectureApproach }}</p>
            </article>

            <article class="case-section case-note">
              <h2>Demonstration Scope Note</h2>
              <p>{{ item.outcomeNote }}</p>
            </article>
          </div>

          <aside class="case-aside" vhReveal="fade-up">
            <div class="aside-box">
              <span class="aside-label">ARCHITECTURE STACK</span>
              <div class="stack-pills">
                @for (tech of item.technologies; track tech) {
                  <span>{{ tech }}</span>
                }
              </div>

              <a class="vh-btn-primary aside-cta" routerLink="/contact" vhMagnetic>
                <span>START A SIMILAR BUILD</span>
                <vh-icon name="arrow-up-right" [size]="15" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    } @else {
      <section class="inner-hero">
        <div class="container">
          <h1 class="page-hero-title">Case study not found.</h1>
          <a class="vh-btn-outline" routerLink="/work">RETURN TO WORK</a>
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
      margin-bottom: 1.75rem;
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

    .case-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }

    .demo-badge {
      padding: 0.35rem 0.7rem;
      border: 1px solid rgba(139, 207, 255, 0.42);
      background: rgba(139, 207, 255, 0.1);
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.16em;
      color: $color-ice;
    }

    .industry-tag {
      font-family: $font-mono;
      font-size: 0.64rem;
      letter-spacing: 0.16em;
      color: $color-muted;
      text-transform: uppercase;
    }

    .hero-summary {
      max-width: 60ch;
    }

    .case-body {
      background: $color-void;
    }

    .case-grid {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: clamp(2rem, 5vw, 4.5rem);
      align-items: start;
    }

    .case-main {
      display: grid;
      gap: 1.75rem;
    }

    .case-section {
      @include architectural-card;
      padding: 2rem;

      h2 {
        margin: 0 0 0.85rem;
        font-family: $font-display;
        font-size: 1.35rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-silver;
        font-size: 0.94rem;
        line-height: 1.78;
      }
    }

    .case-note {
      border-style: dashed;
      border-color: rgba(139, 207, 255, 0.35);
    }

    .aside-box {
      @include architectural-card;
      padding: 2rem;
      display: grid;
      gap: 1.35rem;
    }

    .aside-label {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    .stack-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;

      span {
        padding: 0.4rem 0.7rem;
        border: 1px solid $color-border;
        font-family: $font-mono;
        font-size: 0.62rem;
        color: $color-silver;
      }
    }

    .aside-cta {
      width: 100%;
    }

    @media (max-width: $bp-tablet) {
      .case-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly project = computed(() =>
    PROJECTS.find((item) => item.slug === this.slug())
  );

  constructor() {
    effect(() => {
      const current = this.project();
      if (current) {
        this.seo.update({
          title: `${current.name} | Work | Valhalla`,
          description: current.shortDescription,
          path: current.route
        });
      }
    });
  }
}
