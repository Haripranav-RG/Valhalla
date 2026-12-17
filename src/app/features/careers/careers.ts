import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { CAREER_TRACKS } from '../../data/domain.data';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-careers',
  standalone: true,
  imports: [RouterLink, IconComponent, TiltSpotlightDirective, ScrollRevealDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>CAREERS</span>
        </p>
        <h1 class="page-hero-title">
          Build meaningful<br><em>systems with us.</em>
        </h1>
        <p class="section-lead hero-lead">
          We value architectural rigor, curiosity, and clear ownership. Formal role openings and
          hiring details will be published here as tracks open.
        </p>
      </div>
    </section>

    <section class="section-pad careers-body">
      <div class="container">
        <div class="tracks-grid" vhReveal="stagger">
          @for (track of tracks; track track.id) {
            <article class="track-card" vhTiltSpotlight [tiltIntensity]="4" [tiltLift]="5">
              <div class="track-top">
                <span class="track-status">{{ track.status }}</span>
                <vh-icon name="briefcase" [size]="18" />
              </div>
              <h2>{{ track.discipline }}</h2>
              <p class="track-focus">{{ track.focus }}</p>
              <p class="track-summary">{{ track.summary }}</p>
              <a class="vh-text-cta" routerLink="/contact">
                <span>INTRODUCE YOURSELF</span>
                <vh-icon name="arrow-up-right" [size]="14" />
              </a>
            </article>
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
      max-width: 58ch;
    }

    .careers-body {
      background: $color-void;
    }

    .tracks-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.35rem;
    }

    .track-card {
      @include architectural-card;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;

      h2 {
        margin: 0.3rem 0 0;
        font-family: $font-display;
        font-size: 1.32rem;
        font-weight: 500;
      }
    }

    .track-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $color-ice;
    }

    .track-status {
      padding: 0.28rem 0.62rem;
      border: 1px solid rgba(139, 207, 255, 0.35);
      font-family: $font-mono;
      font-size: 0.56rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: $color-ice;
    }

    .track-focus {
      margin: 0;
      font-family: $font-mono;
      font-size: 0.66rem;
      letter-spacing: 0.08em;
      color: $color-silver;
    }

    .track-summary {
      margin: 0 0 0.75rem;
      color: $color-muted;
      font-size: 0.88rem;
      line-height: 1.7;
      flex: 1;
    }

    @media (max-width: $bp-tablet) {
      .tracks-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Careers implements OnInit {
  private readonly seo = inject(SeoService);
  readonly tracks = CAREER_TRACKS;

  ngOnInit(): void {
    this.seo.update({
      title: 'Careers | Valhalla Software Technology',
      description:
        'Explore engineering disciplines and future opportunities at Valhalla Software Technology.',
      path: '/careers'
    });
  }
}
