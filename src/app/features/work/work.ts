import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { PROJECTS } from '../../data/projects.data';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-work',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>SELECTED WORK</span>
        </p>
        <h1 class="page-hero-title">
          Proof in<br><em>architecture.</em>
        </h1>
        <p class="section-lead hero-lead">
          Each entry below is a clearly labeled architectural demonstration illustrating how
          Valhalla approaches complex engineering problems. Verified production case studies will
          replace demonstrations once authorized for publication.
        </p>

        <div class="filter-bar" role="tablist" aria-label="Filter projects by industry">
          @for (ind of industries; track ind) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedIndustry() === ind"
              class="filter-pill"
              [class.is-active]="selectedIndustry() === ind"
              (click)="selectedIndustry.set(ind)"
            >
              {{ ind }}
            </button>
          }
        </div>
      </div>
    </section>

    <section class="section-pad work-body">
      <div class="container">
        <div class="work-list" vhReveal="stagger">
          @for (project of filteredProjects(); track project.id; let i = $index) {
            <a
              class="case-card"
              [routerLink]="project.route"
              vhTiltSpotlight
              [tiltIntensity]="4"
              [tiltLift]="6"
            >
              <div class="case-plate" [attr.data-variant]="project.visualVariant" aria-hidden="true">
                <span class="plate-badge">{{ project.classification }}</span>
                <div class="plate-shape"></div>
              </div>

              <div class="case-content">
                <div class="case-meta">
                  <span>0{{ i + 1 }}</span>
                  <span>{{ project.industry }}</span>
                </div>
                <h2>{{ project.name }}</h2>
                <p>{{ project.shortDescription }}</p>

                <div class="case-bottom">
                  <ul class="tech-list">
                    @for (tech of project.technologies; track tech) {
                      <li>{{ tech }}</li>
                    }
                  </ul>
                  <span class="case-link">
                    <span>READ CASE STUDY</span>
                    <vh-icon name="arrow-up-right" [size]="14" />
                  </span>
                </div>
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
      max-width: 60ch;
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
      transition: border-color 0.25s ease, color 0.25s ease, background-color 0.25s ease;

      &:hover,
      &.is-active {
        border-color: $color-ice;
        color: $color-white;
        background: rgba(139, 207, 255, 0.14);
      }
    }

    .work-body {
      background: $color-void;
    }

    .work-list {
      display: grid;
      gap: 1.5rem;
    }

    .case-card {
      @include architectural-card;
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      overflow: hidden;

      &:hover {
        border-color: rgba(139, 207, 255, 0.52);

        .plate-shape {
          transform: translate(-50%, -50%) scale(1.06);
        }

        .case-link {
          gap: 0.85rem;
          color: $color-ice-bright;
        }
      }
    }

    .case-plate {
      position: relative;
      min-height: 260px;
      border-right: 1px solid $color-border;
      background: radial-gradient(ellipse at 50% 42%, #203449 0%, #0b1420 62%, #05070a 100%);
      overflow: hidden;
    }

    .plate-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      padding: 0.35rem 0.65rem;
      border: 1px solid rgba(139, 207, 255, 0.32);
      background: rgba(5, 7, 10, 0.8);
      font-family: $font-mono;
      font-size: 0.54rem;
      letter-spacing: 0.15em;
      color: $color-ice;
    }

    .plate-shape {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 140px;
      height: 140px;
      transform: translate(-50%, -50%);
      border: 1px solid rgba(139, 207, 255, 0.34);
      background: linear-gradient(145deg, rgba(139, 207, 255, 0.14), rgba(5, 7, 10, 0.85));
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);

      [data-variant='monolith'] & {
        clip-path: polygon(50% 5%, 92% 32%, 78% 92%, 22% 92%, 8% 32%);
      }

      [data-variant='orbital'] & {
        border-radius: 50%;
        box-shadow: 0 0 0 22px rgba(139, 207, 255, 0.06);
      }

      [data-variant='lattice'] & {
        transform: translate(-50%, -50%) rotate(45deg);
      }
    }

    .case-content {
      padding: clamp(1.75rem, 3vw, 2.5rem);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;

      h2 {
        margin: 0;
        font-family: $font-display;
        font-size: clamp(1.4rem, 2.4vw, 1.9rem);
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

    .case-meta {
      display: flex;
      justify-content: space-between;
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.16em;
      color: $color-ice;
    }

    .case-bottom {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(210, 224, 240, 0.08);
    }

    .tech-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;

      li {
        padding: 0.3rem 0.6rem;
        border: 1px solid $color-border;
        font-family: $font-mono;
        font-size: 0.58rem;
        color: $color-silver;
      }
    }

    .case-link {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.16em;
      color: $color-ice;
      transition: gap 0.25s ease, color 0.25s ease;
    }

    @media (max-width: $bp-tablet) {
      .case-card {
        grid-template-columns: 1fr;
      }

      .case-plate {
        border-right: 0;
        border-bottom: 1px solid $color-border;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Work implements OnInit {
  private readonly seo = inject(SeoService);

  readonly allProjects = PROJECTS;
  readonly industries = ['ALL', ...new Set(PROJECTS.map((p) => p.industry))];
  readonly selectedIndustry = signal<string>('ALL');

  readonly filteredProjects = computed(() => {
    const ind = this.selectedIndustry();
    if (ind === 'ALL') {
      return this.allProjects;
    }
    return this.allProjects.filter((project) => project.industry === ind);
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Work | Valhalla Software Technology',
      description:
        'Architectural demonstration case studies across AI platforms, cloud infrastructure, and high-performance web systems.',
      path: '/work'
    });
  }
}
