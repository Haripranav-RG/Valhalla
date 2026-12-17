import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_INFO } from '../../data/company.data';
import { FOOTER_LINK_GROUPS } from '../../data/navigation.data';
import { BrandEmblemComponent } from '../../shared/components/brand-emblem.component';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'vh-footer',
  standalone: true,
  imports: [RouterLink, BrandEmblemComponent, IconComponent],
  template: `
    <footer class="site-footer">
      <div class="architectural-divider"></div>

      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="brand" routerLink="/" aria-label="Valhalla Software Technology home">
            <vh-brand-emblem [size]="36" />
            <span class="brand-copy">
              <strong>{{ company.wordmarkDisplay }}</strong>
              <small>{{ company.subtitle }}</small>
            </span>
          </a>
          <p class="footer-tagline">{{ company.footerTagline }}</p>
          <p class="footer-philosophy">{{ company.philosophy }}</p>
          <a class="vh-text-cta" routerLink="/contact">
            <span>START A CONVERSATION</span>
            <vh-icon name="arrow-up-right" [size]="15" />
          </a>
        </div>

        @for (group of linkGroups; track group.heading) {
          <div class="footer-column">
            <h3>{{ group.heading }}</h3>
            <ul>
              @for (link of group.links; track link.path) {
                <li>
                  <a [routerLink]="link.path">{{ link.label }}</a>
                </li>
              }
            </ul>
          </div>
        }

        <div class="footer-column footer-meta-col">
          <h3>Connect</h3>
          <p class="meta-note">{{ company.contactPlaceholderNote }}</p>

          <div class="social-placeholders">
            <span class="meta-heading">SOCIAL CHANNELS</span>
            @for (social of company.socialPlaceholders; track social.label) {
              <div class="social-row">
                <span>{{ social.label }}</span>
                <small>{{ social.status }}</small>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <span>© {{ year }} Valhalla Software Technology. All rights reserved.</span>
        <div class="legal-links">
          <a routerLink="/privacy-policy">Privacy Policy</a>
          <a routerLink="/terms-and-conditions">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;

    .site-footer {
      background: linear-gradient(180deg, $color-obsidian 0%, $color-void 100%);
      padding-bottom: 2rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.4fr 0.85fr 1fr 1.15fr;
      gap: clamp(2.25rem, 4vw, 4rem);
      padding-block: clamp(4rem, 7vw, 6rem) clamp(3rem, 5vw, 4.5rem);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.85rem;
    }

    .brand-copy {
      display: grid;
      gap: 0.16rem;

      strong {
        font-family: $font-display;
        font-size: 0.92rem;
        font-weight: 500;
        letter-spacing: 0.34em;
        color: $color-white;
      }

      small {
        font-family: $font-mono;
        font-size: 0.48rem;
        letter-spacing: 0.24em;
        color: $color-muted;
      }
    }

    .footer-tagline {
      max-width: 34ch;
      margin: 1.5rem 0 0.85rem;
      color: $color-muted;
      font-size: 0.9rem;
      line-height: 1.75;
    }

    .footer-philosophy {
      margin: 0 0 1.75rem;
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.24em;
      color: $color-ice;
    }

    .footer-column {
      h3 {
        margin: 0 0 1.25rem;
        font-family: $font-mono;
        font-size: 0.64rem;
        font-weight: 500;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: $color-white;
      }

      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.72rem;
      }

      a {
        color: $color-muted;
        font-size: 0.86rem;
        transition: color 0.2s ease, transform 0.2s ease;
        display: inline-block;

        &:hover {
          color: $color-ice;
          transform: translateX(3px);
        }
      }
    }

    .meta-note {
      margin: 0 0 1.4rem;
      color: $color-muted;
      font-size: 0.84rem;
      line-height: 1.7;
    }

    .social-placeholders {
      display: grid;
      gap: 0.65rem;
      padding: 1rem;
      border: 1px solid $color-border;
      background: rgba(13, 23, 36, 0.42);
    }

    .meta-heading {
      font-family: $font-mono;
      font-size: 0.56rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    .social-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.75rem;
      font-size: 0.78rem;
      color: $color-silver;

      small {
        font-family: $font-mono;
        font-size: 0.56rem;
        color: $color-subtle;
      }
    }

    .footer-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      padding-top: 1.6rem;
      border-top: 1px solid rgba(210, 224, 240, 0.1);
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.12em;
      color: $color-subtle;
    }

    .legal-links {
      display: flex;
      gap: 1.6rem;

      a {
        transition: color 0.2s ease;

        &:hover {
          color: $color-ice;
        }
      }
    }

    @media (max-width: $bp-tablet) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: $bp-mobile) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer {
  readonly company = COMPANY_INFO;
  readonly linkGroups = FOOTER_LINK_GROUPS;
  readonly year = new Date().getFullYear();
}
