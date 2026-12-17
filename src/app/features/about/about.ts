import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { COMPANY_INFO } from '../../data/company.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';

@Component({
  selector: 'vh-about',
  standalone: true,
  imports: [RouterLink, IconComponent, ScrollRevealDirective, TiltSpotlightDirective, MagneticDirective],
  template: `
    <section class="inner-hero">
      <div class="container about-hero-grid">
        <div>
          <p class="eyebrow">
            <span class="diamond-glyph" aria-hidden="true"></span>
            <span>ABOUT VALHALLA</span>
          </p>
          <h1 class="page-hero-title">
            Built on intent.<br><em>Engineered to ascend.</em>
          </h1>
          <p class="section-lead hero-copy">
            Valhalla Software Technology is an engineering-first technology company focused on
            intelligent software systems, applied AI, and resilient cloud architecture.
          </p>
        </div>

        <aside class="manifesto-card" vhTiltSpotlight [tiltIntensity]="4" [tiltLift]="4">
          <span class="manifesto-label">CORE PHILOSOPHY</span>
          <strong>{{ company.philosophy }}</strong>
          <p>{{ company.heroStatement }}</p>
        </aside>
      </div>
    </section>

    <section class="section-pad about-body">
      <div class="container">
        <div class="split-narrative" vhReveal="fade-up">
          <div>
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>ENGINEERING POSTURE</span>
            </p>
            <h2 class="section-title">Clarity before<br><em>complexity.</em></h2>
          </div>

          <div class="narrative-prose">
            <p class="section-lead">
              Technology only creates durable value when architecture, security, and human usability
              are treated as one unified problem. We favor explicit boundaries, measurable
              performance targets, and maintainable codebases over brittle shortcuts.
            </p>
            <div class="placeholder-callout">
              <span>CONTENT PLACEHOLDER</span>
              <p>
                Verified company history, leadership profiles, and organizational milestones will be
                published here once supplied.
              </p>
            </div>
          </div>
        </div>

        <div class="architectural-divider section-divider" vhReveal="divider"></div>

        <div class="principles-wrap">
          <p class="eyebrow">
            <span class="diamond-glyph" aria-hidden="true"></span>
            <span>GUIDING PRINCIPLES</span>
          </p>
          <div class="principles-grid" vhReveal="stagger">
            @for (item of company.engineeringPrinciples; track item.code) {
              <article class="principle-tile">
                <div class="tile-head">
                  <span>{{ item.code }}</span>
                  <vh-icon [name]="item.icon" [size]="18" />
                </div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.summary }}</p>
              </article>
            }
          </div>
        </div>

        <div class="about-cta" vhReveal="fade-up">
          <a class="vh-btn-primary" routerLink="/services" vhMagnetic>
            <span>EXPLORE CAPABILITIES</span>
            <vh-icon name="arrow-up-right" [size]="15" />
          </a>
          <a class="vh-btn-outline" routerLink="/contact" vhMagnetic>
            <span>START A CONVERSATION</span>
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

    .about-hero-grid {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: clamp(2rem, 5vw, 4rem);
      align-items: end;
    }

    .hero-copy {
      max-width: 56ch;
    }

    .manifesto-card {
      @include architectural-card;
      padding: 2rem;
      display: grid;
      gap: 0.9rem;

      strong {
        font-family: $font-display;
        font-size: 1.45rem;
        letter-spacing: 0.14em;
        color: $color-white;
      }

      p {
        margin: 0;
        font-family: $font-mono;
        font-size: 0.66rem;
        line-height: 1.75;
        letter-spacing: 0.16em;
        color: $color-muted;
      }
    }

    .manifesto-label {
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.2em;
      color: $color-ice;
    }

    .about-body {
      background: $color-void;
    }

    .split-narrative {
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      gap: clamp(2rem, 5vw, 5rem);
      align-items: start;
    }

    .narrative-prose {
      display: grid;
      gap: 1.75rem;
    }

    .placeholder-callout {
      padding: 1.25rem 1.4rem;
      border: 1px dashed rgba(139, 207, 255, 0.35);
      background: rgba(13, 23, 36, 0.45);

      span {
        display: block;
        margin-bottom: 0.45rem;
        font-family: $font-mono;
        font-size: 0.58rem;
        letter-spacing: 0.18em;
        color: $color-ice;
      }

      p {
        margin: 0;
        font-size: 0.85rem;
        line-height: 1.65;
        color: $color-muted;
      }
    }

    .section-divider {
      margin-block: clamp(3.5rem, 6vw, 5.5rem);
    }

    .principles-grid {
      margin-top: 2rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.15rem;
    }

    .principle-tile {
      @include architectural-card;
      padding: 1.65rem;

      h3 {
        margin: 1rem 0 0.6rem;
        font-family: $font-display;
        font-size: 1.15rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.86rem;
        line-height: 1.7;
      }
    }

    .tile-head {
      display: flex;
      justify-content: space-between;
      color: $color-ice;

      span {
        font-family: $font-mono;
        font-size: 0.62rem;
        color: $color-subtle;
      }
    }

    .about-cta {
      margin-top: 3.5rem;
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    @media (max-width: $bp-tablet) {
      .about-hero-grid,
      .split-narrative,
      .principles-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class About implements OnInit {
  private readonly seo = inject(SeoService);
  readonly company = COMPANY_INFO;

  ngOnInit(): void {
    this.seo.update({
      title: 'About | Valhalla Software Technology',
      description:
        'Learn about Valhalla Software Technology, our engineering philosophy, and the six foundational standards behind our work.',
      path: '/about'
    });
  }
}
