import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'vh-terms-and-conditions',
  standalone: true,
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>LEGAL / DRAFT PLACEHOLDER</span>
        </p>
        <h1 class="page-hero-title">Terms &amp; Conditions</h1>
        <p class="section-lead legal-lead">
          Structured template placeholder for Valhalla Software Technology. Review and adapt for
          your operating jurisdiction prior to production launch.
        </p>
      </div>
    </section>

    <section class="section-pad legal-body">
      <div class="container legal-stack">
        <article class="legal-block">
          <h2>1. Informational Nature</h2>
          <p>
            Content presented on this website—including architectural demonstrations and capability
            overviews—is provided for general informational purposes and does not constitute a
            binding commercial offer.
          </p>
        </article>

        <article class="legal-block">
          <h2>2. Intellectual Property &amp; Third-Party Marks</h2>
          <p>
            Valhalla brand marks and original content belong to Valhalla Software Technology.
            Third-party platform names or marks displayed in ecosystem contexts remain the
            property of their respective owners and do not imply endorsement or partnership.
          </p>
        </article>

        <article class="legal-block">
          <h2>3. Governing Law</h2>
          <p>
            Specify the legal entity registration details, liability clauses, and governing
            jurisdiction before commercial publication.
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
export class TermsAndConditions implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Terms & Conditions | Valhalla Software Technology',
      description: 'Terms and Conditions draft placeholder for Valhalla Software Technology.',
      path: '/terms-and-conditions'
    });
  }
}
