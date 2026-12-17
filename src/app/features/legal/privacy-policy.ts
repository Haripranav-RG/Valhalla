import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'vh-privacy-policy',
  standalone: true,
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>LEGAL / DRAFT PLACEHOLDER</span>
        </p>
        <h1 class="page-hero-title">Privacy Policy</h1>
        <p class="section-lead legal-lead">
          Structured template placeholder for Valhalla Software Technology. Review and finalize
          with qualified legal counsel before publishing in production.
        </p>
      </div>
    </section>

    <section class="section-pad legal-body">
      <div class="container legal-stack">
        <article class="legal-block">
          <h2>1. Information Collection</h2>
          <p>
            When a contact endpoint is connected, information submitted through enquiry forms
            (such as name, work email, and project context) should be collected solely for responding
            to business enquiries.
          </p>
        </article>

        <article class="legal-block">
          <h2>2. Telemetry &amp; Cookies</h2>
          <p>
            This application currently sets no advertising trackers. Any future analytics or error
            monitoring must be disclosed here alongside appropriate consent controls.
          </p>
        </article>

        <article class="legal-block">
          <h2>3. Retention &amp; Contact</h2>
          <p>
            Define statutory retention periods, jurisdictional data rights (e.g., GDPR/CCPA where
            applicable), and the verified Data Protection contact address prior to launch.
          </p>
        </article>
      </div>
    </section>
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'mixins/effects' as *;

    .legal-lead {
      max-width: 60ch;
    }

    .legal-body {
      background: $color-void;
    }

    .legal-stack {
      display: grid;
      gap: 1.5rem;
      max-width: 820px;
      margin-inline: 0;
    }

    .legal-block {
      @include architectural-card;
      padding: 2rem;

      h2 {
        margin: 0 0 0.75rem;
        font-family: $font-display;
        font-size: 1.3rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.92rem;
        line-height: 1.78;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrivacyPolicy implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Privacy Policy | Valhalla Software Technology',
      description: 'Privacy Policy draft placeholder for Valhalla Software Technology.',
      path: '/privacy-policy'
    });
  }
}
