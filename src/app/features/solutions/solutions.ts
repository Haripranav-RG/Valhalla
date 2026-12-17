import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { SOLUTIONS } from '../../data/domain.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-solutions',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, MagneticDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>SOLUTIONS</span>
        </p>
        <h1 class="page-hero-title">
          Architecture shaped<br><em>around real domains.</em>
        </h1>
        <p class="section-lead hero-lead">
          Domain-oriented solution blueprints pairing intelligent software, security governance,
          and cloud foundations around measurable operational needs.
        </p>
      </div>
    </section>

    <section class="section-pad solutions-body">
      <div class="container">
        <div class="solutions-grid" vhReveal="stagger">
          @for (item of solutions; track item.id) {
            <article class="solution-card" vhTiltSpotlight [tiltIntensity]="5" [tiltLift]="6">
              <div class="sol-top">
                <span class="sol-code">{{ item.code }} / {{ item.domain }}</span>
                <vh-icon [name]="item.icon" [size]="20" />
              </div>
              <h2>{{ item.title }}</h2>
              <p>{{ item.summary }}</p>
              <ul>
                @for (cap of item.capabilities; track cap) {
                  <li>
                    <vh-icon name="check" [size]="15" />
                    <span>{{ cap }}</span>
                  </li>
                }
              </ul>
            </article>
          }
        </div>

        <div class="solutions-cta" vhReveal="fade-up">
          <a class="vh-btn-primary" routerLink="/contact" vhMagnetic>
            <span>EXPLORE A TAILORED SOLUTION</span>
            <vh-icon name="arrow-up-right" [size]="15" />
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
      max-width: 56ch;
    }

    .solutions-body {
      background: $color-void;
    }

    .solutions-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.35rem;
    }

    .solution-card {
      @include architectural-card;
      padding: clamp(1.85rem, 3.2vw, 2.5rem);
      display: grid;
      gap: 1.1rem;

      h2 {
        margin: 0;
        font-family: $font-display;
        font-size: 1.5rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.9rem;
        line-height: 1.72;
      }

      ul {
        list-style: none;
        margin: 0.35rem 0 0;
        padding: 1.15rem 0 0;
        border-top: 1px solid $color-border;
        display: grid;
        gap: 0.7rem;
      }

      li {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        font-size: 0.85rem;
        color: $color-silver;

        :global(vh-icon) {
          color: $color-ice;
        }
      }
    }

    .sol-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $color-ice;
    }

    .sol-code {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: $color-ice;
    }

    .solutions-cta {
      margin-top: 3rem;
    }

    @media (max-width: $bp-tablet) {
      .solutions-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Solutions implements OnInit {
  private readonly seo = inject(SeoService);
  readonly solutions = SOLUTIONS;

  ngOnInit(): void {
    this.seo.update({
      title: 'Solutions | Valhalla Software Technology',
      description:
        'Enterprise AI, legacy modernization, cloud security foundations, and high-trust digital products by Valhalla Software Technology.',
      path: '/solutions'
    });
  }
}
