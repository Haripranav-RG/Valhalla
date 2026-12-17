import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeoService } from '../../core/services/seo.service';
import { COMPANY_INFO } from '../../data/company.data';
import { SERVICES } from '../../data/services.data';
import { IconComponent } from '../../shared/components/icon.component';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'vh-contact',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent, MagneticDirective],
  template: `
    <section class="inner-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="diamond-glyph" aria-hidden="true"></span>
          <span>CONTACT</span>
        </p>
        <h1 class="page-hero-title">
          Let's build<br><em>what's next.</em>
        </h1>
        <p class="section-lead hero-lead">
          Share your project scope, architectural challenge, or engineering question.
        </p>
      </div>
    </section>

    <section class="section-pad contact-body">
      <div class="container contact-grid">
        <form class="contact-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <div class="field">
            <label for="vh-name">YOUR NAME</label>
            <input
              id="vh-name"
              formControlName="name"
              autocomplete="name"
              placeholder="Full name"
              [attr.aria-invalid]="isInvalid('name')"
            />
            @if (isInvalid('name')) {
              <span class="field-error">Please enter your name.</span>
            }
          </div>

          <div class="field">
            <label for="vh-email">WORK EMAIL</label>
            <input
              id="vh-email"
              type="email"
              formControlName="email"
              autocomplete="email"
              placeholder="name@organization.com"
              [attr.aria-invalid]="isInvalid('email')"
            />
            @if (isInvalid('email')) {
              <span class="field-error">Please enter a valid work email address.</span>
            }
          </div>

          <div class="field">
            <label for="vh-focus">PRIMARY CAPABILITY</label>
            <select id="vh-focus" formControlName="capability">
              <option value="General Enquiry">General Engineering Enquiry</option>
              @for (service of services; track service.id) {
                <option [value]="service.title">{{ service.title }}</option>
              }
            </select>
          </div>

          <div class="field">
            <label for="vh-message">PROJECT CONTEXT</label>
            <textarea
              id="vh-message"
              formControlName="message"
              rows="5"
              placeholder="Outline your goals, technical constraints, and timeline..."
              [attr.aria-invalid]="isInvalid('message')"
            ></textarea>
            @if (isInvalid('message')) {
              <span class="field-error">Please describe what you are looking to build.</span>
            }
          </div>

          <button class="vh-btn-primary submit-btn" type="submit" vhMagnetic>
            <span>VALIDATE ENQUIRY</span>
            <vh-icon name="arrow-up-right" [size]="15" />
          </button>

          @if (notice()) {
            <p
              class="form-notice"
              [class.is-error]="hasError()"
              role="status"
              aria-live="polite"
            >
              {{ notice() }}
            </p>
          }
        </form>

        <aside class="contact-aside">
          <div class="aside-card">
            <span class="aside-label">DIRECT CHANNELS</span>
            <p>{{ company.contactPlaceholderNote }}</p>
          </div>

          <div class="aside-card">
            <span class="aside-label">INTEGRATION STATUS</span>
            <p>
              This form performs client-side validation only and does not transmit data yet.
              Connect a secure backend endpoint or verified form API prior to production deployment.
            </p>
          </div>
        </aside>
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

    .contact-body {
      background: $color-void;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: clamp(2.5rem, 5vw, 5rem);
      align-items: start;
    }

    .contact-form {
      display: grid;
      gap: 1.5rem;
    }

    .field {
      display: grid;
      gap: 0.55rem;

      label {
        font-family: $font-mono;
        font-size: 0.62rem;
        letter-spacing: 0.16em;
        color: $color-silver;
      }

      input,
      textarea,
      select {
        width: 100%;
        padding: 0.95rem 1.05rem;
        border: 1px solid $color-border-strong;
        background: rgba(13, 23, 36, 0.58);
        color: $color-white;
        font-size: 0.92rem;
        transition: border-color 0.25s ease, background-color 0.25s ease;

        &::placeholder {
          color: $color-subtle;
        }

        &:focus {
          outline: none;
          border-color: $color-ice;
          background: rgba(17, 30, 46, 0.78);
        }
      }

      option {
        background: $color-night;
        color: $color-white;
      }
    }

    .field-error {
      font-family: $font-mono;
      font-size: 0.62rem;
      color: #ff9c9c;
    }

    .submit-btn {
      justify-self: start;
    }

    .form-notice {
      margin: 0;
      padding: 1rem 1.2rem;
      border: 1px solid rgba(139, 207, 255, 0.42);
      background: rgba(139, 207, 255, 0.08);
      font-size: 0.86rem;
      line-height: 1.65;
      color: $color-ice-bright;

      &.is-error {
        border-color: rgba(255, 140, 140, 0.45);
        background: rgba(255, 120, 120, 0.08);
        color: #ffb8b8;
      }
    }

    .contact-aside {
      display: grid;
      gap: 1.35rem;
    }

    .aside-card {
      @include architectural-card;
      padding: 1.85rem;
      display: grid;
      gap: 0.75rem;

      p {
        margin: 0;
        color: $color-muted;
        font-size: 0.86rem;
        line-height: 1.72;
      }
    }

    .aside-label {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    @media (max-width: $bp-tablet) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contact implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly seo = inject(SeoService);

  readonly company = COMPANY_INFO;
  readonly services = SERVICES;
  readonly notice = signal('');
  readonly hasError = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    capability: ['General Engineering Enquiry'],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]]
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Contact | Valhalla Software Technology',
      description:
        'Start a conversation with Valhalla Software Technology regarding software engineering, AI systems, or cloud architecture.',
      path: '/contact'
    });
  }

  isInvalid(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.hasError.set(true);
      this.notice.set('Please complete all required fields with a valid email address and project summary.');
      return;
    }
    this.hasError.set(false);
    this.notice.set(
      'Enquiry validated locally. No message was transmitted because a live delivery endpoint must be configured prior to production launch.'
    );
  }
}
