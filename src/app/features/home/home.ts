import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../animations/gsap/scroll-reveal.directive';
import { PlatformService } from '../../core/services/platform.service';
import { SeoService } from '../../core/services/seo.service';
import { COMPANY_INFO } from '../../data/company.data';
import { PROJECTS } from '../../data/projects.data';
import { SERVICES } from '../../data/services.data';
import { ECOSYSTEM_PLATFORMS, TECHNOLOGY_CATEGORIES } from '../../data/technologies.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltSpotlightDirective } from '../../shared/directives/tilt-spotlight.directive';
import { HeroSectionComponent } from './sections/hero-section.component';

@Component({
  selector: 'vh-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroSectionComponent,
    IconComponent,
    TiltSpotlightDirective,
    MagneticDirective,
    ScrollRevealDirective
  ],
  template: `
    <div id="hero-top">
      <vh-hero-section (navigateSection)="scrollToSection($event)" />
    </div>

    <!-- Section 2 & 3: Editorial Company Introduction -->
    <section id="intro" class="intro-section section-shell section-pad">
      <div class="intro-backdrop" aria-hidden="true"></div>
      <div class="container">
        <div class="intro-grid" vhReveal="fade-up">
          <div class="intro-heading">
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>01 / WHO WE ARE</span>
            </p>
            <h2 class="section-title" vhReveal="text-mask">
              WE BUILD TECHNOLOGY<br>THAT MOVES <em>BUSINESS FORWARD.</em>
            </h2>
          </div>

          <div class="intro-copy">
            <p class="section-lead">
              Valhalla Software Technology brings systems architecture, applied artificial
              intelligence, and refined digital craft into a single engineering practice.
            </p>
            <p class="section-lead">
              Every system we design is built for clarity under pressure—combining disciplined
              foundations with modern capability so organizations can evolve without accumulating
              fragile debt.
            </p>
            <a class="vh-text-cta" routerLink="/about">
              <span>ABOUT OUR ENGINEERING PRACTICE</span>
              <vh-icon name="arrow-up-right" [size]="15" />
            </a>
          </div>
        </div>

        <div class="ecosystem-context-strip" vhReveal="fade-up">
          <span class="context-label">ECOSYSTEM CONTEXT</span>
          <p>
            Our engineering workflows interface with major cloud, industrial, and AI ecosystems—including
            @for (item of ecosystemPlatforms; track item.id; let last = $last) {
              <span>{{ item.name }}{{ last ? '.' : ', ' }}</span>
            }
            Displayed ecosystem marks represent technology environments of interest, not claimed official partnerships.
          </p>
        </div>
      </div>
    </section>

    <div class="architectural-divider" vhReveal="divider"></div>

    <!-- Section 4: Services (8 Capabilities with 3D Tilt & Dynamic Spotlight) -->
    <section id="services" class="services-section section-shell section-pad">
      <div class="container">
        <div class="section-header" vhReveal="fade-up">
          <div>
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>02 / CAPABILITIES</span>
            </p>
            <h2 class="section-title">
              Precision engineering<br>across <em>every layer.</em>
            </h2>
          </div>
          <a class="vh-btn-outline" routerLink="/services" vhMagnetic>
            <span>VIEW ALL CAPABILITIES</span>
            <vh-icon name="arrow-up-right" [size]="14" />
          </a>
        </div>

        <div class="service-grid" vhReveal="stagger">
          @for (service of services; track service.id; let i = $index) {
            <a
              class="service-card"
              [routerLink]="service.route"
              vhTiltSpotlight
              [tiltIntensity]="7"
              [tiltLift]="8"
            >
              <div class="card-top">
                <span class="card-index">0{{ i + 1 }}</span>
                <span class="card-cat">{{ service.category }}</span>
              </div>

              <div class="card-icon-box">
                <vh-icon [name]="service.icon" [size]="22" />
              </div>

              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>

              <span class="card-explore">
                <span>EXPLORE</span>
                <vh-icon name="arrow-up-right" [size]="14" />
              </span>
            </a>
          }
        </div>
      </div>
    </section>

    <div class="architectural-divider" vhReveal="divider"></div>

    <!-- Section 5: Technology Ecosystem Visualization -->
    <section id="ecosystem" class="stack-section section-shell section-pad">
      <div class="container">
        <div class="section-header" vhReveal="fade-up">
          <div>
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>03 / TECHNOLOGY ARCHITECTURE</span>
            </p>
            <h2 class="section-title">
              Modern stack<br><em>disciplines.</em>
            </h2>
          </div>
          <p class="section-lead stack-intro">
            An adaptable architectural matrix spanning backend runtimes, frontend platforms,
            applied AI pipelines, and cloud-native infrastructure.
          </p>
        </div>

        <div class="stack-grid" vhReveal="stagger">
          @for (cat of techCategories; track cat.id) {
            <article class="stack-card" vhTiltSpotlight [tiltIntensity]="5" [tiltLift]="6">
              <div class="stack-card-head">
                <span class="stack-code">{{ cat.code }}</span>
                <vh-icon [name]="cat.icon" [size]="18" />
              </div>
              <h3>{{ cat.title }}</h3>
              <p>{{ cat.summary }}</p>
              <ul class="stack-tags">
                @for (tech of cat.stack; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>

    <div class="architectural-divider" vhReveal="divider"></div>

    <!-- Section 6: Featured Work (Demonstration Case Studies) -->
    <section id="featured-work" class="work-section section-shell section-pad">
      <div class="container">
        <div class="section-header" vhReveal="fade-up">
          <div>
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>04 / SELECTED WORK</span>
            </p>
            <h2 class="section-title">
              Architectural<br><em>demonstrations.</em>
            </h2>
          </div>
          <a class="vh-btn-outline" routerLink="/work" vhMagnetic>
            <span>EXPLORE PORTFOLIO</span>
            <vh-icon name="arrow-up-right" [size]="14" />
          </a>
        </div>

        <div class="work-grid" vhReveal="stagger">
          @for (project of featuredProjects; track project.id; let i = $index) {
            <a
              class="work-card"
              [class.is-wide]="i === 0"
              [routerLink]="project.route"
              vhTiltSpotlight
              [tiltIntensity]="4"
              [tiltLift]="6"
            >
              <div class="work-visual" [attr.data-variant]="project.visualVariant" aria-hidden="true">
                <div class="visual-grid"></div>
                <div class="visual-core"></div>
                <span class="visual-badge">{{ project.classification }}</span>
              </div>

              <div class="work-body">
                <div class="work-meta">
                  <span class="work-industry">{{ project.industry }}</span>
                  <span class="work-idx">CASE 0{{ i + 1 }}</span>
                </div>
                <h3>{{ project.name }}</h3>
                <p>{{ project.shortDescription }}</p>

                <div class="work-footer">
                  <ul class="tech-pills">
                    @for (tech of project.technologies; track tech) {
                      <li>{{ tech }}</li>
                    }
                  </ul>
                  <span class="card-explore">
                    <span>CASE STUDY</span>
                    <vh-icon name="arrow-up-right" [size]="14" />
                  </span>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <div class="architectural-divider" vhReveal="divider"></div>

    <!-- Section 7: Why Valhalla (Engineering Principles) -->
    <section class="principles-section section-shell section-pad">
      <div class="container">
        <div class="section-header" vhReveal="fade-up">
          <div>
            <p class="eyebrow">
              <span class="diamond-glyph" aria-hidden="true"></span>
              <span>05 / WHY VALHALLA</span>
            </p>
            <h2 class="section-title">
              Engineering standards<br>built to <em>endure.</em>
            </h2>
          </div>
          <p class="section-lead stack-intro">
            Six non-negotiable engineering disciplines guiding every architecture review,
            release pipeline, and system delivery.
          </p>
        </div>

        <div class="principles-grid" vhReveal="stagger">
          @for (principle of company.engineeringPrinciples; track principle.code) {
            <article class="principle-card">
              <div class="principle-top">
                <span class="principle-code">{{ principle.code }}</span>
                <vh-icon [name]="principle.icon" [size]="19" />
              </div>
              <h3>{{ principle.title }}</h3>
              <p>{{ principle.summary }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Section 8: Final Cinematic CTA -->
    <section class="closing-cta section-shell">
      <div class="closing-portal" aria-hidden="true"></div>
      <div class="container closing-inner" vhReveal="fade-up">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>INITIATE PARTNERSHIP</span>
        </p>
        <h2 class="closing-title">
          YOUR NEXT GREAT IDEA<br>STARTS <em>HERE.</em>
        </h2>
        <p class="closing-copy">
          Let's turn ambitious ideas into meaningful technology.
        </p>
        <a class="vh-btn-primary" routerLink="/contact" vhMagnetic>
          <span>LET'S BUILD SOMETHING GREAT</span>
          <vh-icon name="arrow-up-right" [size]="15" />
        </a>
      </div>
    </section>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;
    @use 'mixins/effects' as *;

    .intro-section {
      position: relative;
      background: linear-gradient(180deg, $color-void 0%, $color-night 100%);
      overflow: hidden;
    }

    .intro-backdrop {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        radial-gradient(ellipse 65% 50% at 85% 25%, rgba(64, 112, 160, 0.16), transparent 65%),
        radial-gradient(ellipse 50% 45% at 10% 80%, rgba(44, 88, 132, 0.12), transparent 60%);
    }

    .intro-grid {
      position: relative;
      display: grid;
      grid-template-columns: 1.25fr 0.95fr;
      gap: clamp(2rem, 5vw, 5.5rem);
      align-items: end;
    }

    .intro-copy {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
    }

    .ecosystem-context-strip {
      margin-top: clamp(3rem, 5vw, 4.5rem);
      padding: 1.25rem 1.5rem;
      border: 1px solid $color-border;
      background: rgba(11, 20, 32, 0.55);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 1rem 2rem;
      align-items: center;

      .context-label {
        font-family: $font-mono;
        font-size: 0.6rem;
        letter-spacing: 0.2em;
        color: $color-ice;
        white-space: nowrap;
      }

      p {
        margin: 0;
        font-size: 0.82rem;
        line-height: 1.65;
        color: $color-muted;
      }
    }

    .section-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 2rem;
      margin-bottom: clamp(2.5rem, 5vw, 4rem);
    }

    .stack-intro {
      max-width: 42ch;
    }

    .services-section {
      background: linear-gradient(180deg, $color-night 0%, $color-obsidian 100%);
    }

    .service-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.15rem;
    }

    .service-card {
      @include architectural-card;
      display: flex;
      flex-direction: column;
      min-height: 300px;
      padding: 1.65rem;
      overflow: hidden;

      &:hover {
        border-color: rgba(139, 207, 255, 0.55);
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.55), 0 0 28px rgba(139, 207, 255, 0.08);

        .card-icon-box {
          border-color: rgba(139, 207, 255, 0.55);
          color: $color-ice-bright;
          transform: translateZ(16px);
        }

        .card-explore {
          color: $color-ice-bright;
          gap: 0.9rem;
        }
      }

      h3 {
        margin: 0 0 0.75rem;
        font-family: $font-display;
        font-size: 1.18rem;
        font-weight: 500;
        color: $color-white;
      }

      p {
        margin: 0 0 1.75rem;
        font-size: 0.84rem;
        line-height: 1.68;
        color: $color-muted;
        flex: 1;
      }
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.16em;
      color: $color-subtle;
    }

    .card-cat {
      color: rgba(139, 207, 255, 0.78);
    }

    .card-icon-box {
      width: 44px;
      height: 44px;
      margin: 2rem 0 1.35rem;
      display: grid;
      place-items: center;
      border: 1px solid $color-border;
      background: rgba(17, 30, 46, 0.7);
      color: $color-ice;
      transition: transform 0.35s ease, border-color 0.35s ease, color 0.35s ease;
    }

    .card-explore {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
      transition: gap 0.25s ease, color 0.25s ease;
    }

    .stack-section {
      background: linear-gradient(180deg, $color-obsidian 0%, $color-night 100%);
    }

    .stack-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.15rem;
    }

    .stack-card {
      @include architectural-card;
      padding: 1.75rem;
      display: grid;
      gap: 0.9rem;
      align-content: start;

      &:hover {
        border-color: rgba(139, 207, 255, 0.45);
      }

      h3 {
        margin: 0;
        font-family: $font-display;
        font-size: 1.15rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        font-size: 0.84rem;
        line-height: 1.65;
        color: $color-muted;
      }
    }

    .stack-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $color-ice;
    }

    .stack-code {
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      color: $color-subtle;
    }

    .stack-tags {
      list-style: none;
      margin: 0.4rem 0 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;

      li {
        padding: 0.35rem 0.65rem;
        border: 1px solid rgba(210, 224, 240, 0.14);
        background: rgba(5, 7, 10, 0.55);
        font-family: $font-mono;
        font-size: 0.62rem;
        color: $color-silver;
      }
    }

    .work-section {
      background: $color-void;
    }

    .work-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.35rem;
    }

    .work-card {
      @include architectural-card;
      display: grid;
      overflow: hidden;

      &.is-wide {
        grid-column: span 2;
        grid-template-columns: 1.05fr 1fr;
      }

      &:hover {
        border-color: rgba(139, 207, 255, 0.52);

        .visual-core {
          transform: translate(-50%, -50%) scale(1.06);
        }
      }
    }

    .work-visual {
      position: relative;
      min-height: 240px;
      background: radial-gradient(ellipse at 50% 42%, #22384f 0%, #0d1623 58%, #05080d 100%);
      border-bottom: 1px solid $color-border;
      overflow: hidden;
    }

    .work-card.is-wide .work-visual {
      min-height: 320px;
      border-bottom: 0;
      border-right: 1px solid $color-border;
    }

    .visual-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(139, 207, 255, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(139, 207, 255, 0.06) 1px, transparent 1px);
      background-size: 36px 36px;
      mask-image: radial-gradient(circle at center, #000 30%, transparent 85%);
    }

    .visual-core {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 150px;
      height: 150px;
      transform: translate(-50%, -50%);
      border: 1px solid rgba(139, 207, 255, 0.35);
      background: linear-gradient(145deg, rgba(139, 207, 255, 0.14), rgba(5, 7, 10, 0.85));
      box-shadow: 0 0 42px rgba(139, 207, 255, 0.14);
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);

      [data-variant='monolith'] & {
        clip-path: polygon(50% 4%, 92% 30%, 78% 92%, 22% 92%, 8% 30%);
      }

      [data-variant='orbital'] & {
        border-radius: 50%;
        box-shadow: 0 0 0 22px rgba(139, 207, 255, 0.06), 0 0 48px rgba(139, 207, 255, 0.18);
      }

      [data-variant='lattice'] & {
        transform: translate(-50%, -50%) rotate(45deg);
      }
    }

    .visual-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      padding: 0.35rem 0.65rem;
      border: 1px solid rgba(139, 207, 255, 0.32);
      background: rgba(5, 7, 10, 0.78);
      font-family: $font-mono;
      font-size: 0.54rem;
      letter-spacing: 0.16em;
      color: $color-ice;
    }

    .work-body {
      padding: 1.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;

      h3 {
        margin: 0;
        font-family: $font-display;
        font-size: clamp(1.3rem, 2vw, 1.7rem);
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.88rem;
        line-height: 1.7;
        flex: 1;
      }
    }

    .work-meta {
      display: flex;
      justify-content: space-between;
      font-family: $font-mono;
      font-size: 0.58rem;
      letter-spacing: 0.16em;
      color: $color-ice;
    }

    .work-idx {
      color: $color-subtle;
    }

    .work-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(210, 224, 240, 0.08);
    }

    .tech-pills {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;

      li {
        padding: 0.28rem 0.58rem;
        border: 1px solid rgba(210, 224, 240, 0.14);
        font-family: $font-mono;
        font-size: 0.58rem;
        color: $color-silver;
      }
    }

    .principles-section {
      background: linear-gradient(180deg, $color-void 0%, $color-night 100%);
    }

    .principles-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-top: 1px solid $color-border;
      border-left: 1px solid $color-border;
    }

    .principle-card {
      padding: clamp(1.75rem, 3vw, 2.5rem);
      border-right: 1px solid $color-border;
      border-bottom: 1px solid $color-border;
      background: rgba(8, 14, 23, 0.45);
      transition: background-color 0.3s ease;

      &:hover {
        background: rgba(17, 30, 46, 0.65);
      }

      h3 {
        margin: 1.1rem 0 0.65rem;
        font-family: $font-display;
        font-size: 1.18rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.86rem;
        line-height: 1.72;
      }
    }

    .principle-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $color-ice;
    }

    .principle-code {
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.2em;
      color: $color-subtle;
    }

    .closing-cta {
      position: relative;
      overflow: hidden;
      padding-block: clamp(6rem, 11vw, 10rem);
      text-align: center;
      background:
        radial-gradient(ellipse 68% 58% at 50% 45%, rgba(44, 86, 128, 0.34), rgba(8, 14, 23, 0.85) 55%, $color-void 100%);
    }

    .closing-portal {
      position: absolute;
      left: 50%;
      top: 50%;
      width: min(560px, 88vw);
      height: min(560px, 88vw);
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 1px solid rgba(139, 207, 255, 0.16);
      box-shadow: inset 0 0 80px rgba(139, 207, 255, 0.08), 0 0 110px rgba(72, 152, 224, 0.12);
      pointer-events: none;
    }

    .closing-inner {
      position: relative;
      z-index: 2;
      display: grid;
      justify-items: center;
      gap: 1.25rem;
    }

    .closing-title {
      margin: 0;
      font-family: $font-display;
      font-size: clamp(2.5rem, 6.2vw, 5.5rem);
      font-weight: 500;
      line-height: 1.02;
      letter-spacing: -0.05em;

      em {
        font-style: normal;
        color: $color-ice;
      }
    }

    .closing-copy {
      margin: 0 0 0.75rem;
      color: $color-silver;
      font-size: clamp(0.95rem, 1.3vw, 1.12rem);
    }

    @media (max-width: $bp-desktop) {
      .service-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: $bp-tablet) {
      .intro-grid {
        grid-template-columns: 1fr;
      }

      .section-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .stack-grid,
      .principles-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .work-grid {
        grid-template-columns: 1fr;
      }

      .work-card.is-wide {
        grid-column: span 1;
        grid-template-columns: 1fr;

        .work-visual {
          border-right: 0;
          border-bottom: 1px solid $color-border;
        }
      }
    }

    @media (max-width: $bp-mobile) {
      .ecosystem-context-strip {
        grid-template-columns: 1fr;
        gap: 0.6rem;
      }

      .service-grid,
      .stack-grid,
      .principles-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly platform = inject(PlatformService);

  readonly company = COMPANY_INFO;
  readonly services = SERVICES;
  readonly ecosystemPlatforms = ECOSYSTEM_PLATFORMS;
  readonly techCategories = TECHNOLOGY_CATEGORIES;
  readonly featuredProjects = PROJECTS.filter((project) => project.featured);

  ngOnInit(): void {
    this.seo.update({
      title: 'Valhalla Software Technology | Engineering the Future',
      description:
        'Valhalla Software Technology partners with visionary organizations to build intelligent software, AI systems, cloud infrastructure, and digital experiences.',
      path: '/'
    });
  }

  scrollToSection(targetId: string): void {
    if (!this.platform.isBrowser) {
      return;
    }
    const target = this.platform.documentRef.getElementById(targetId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
