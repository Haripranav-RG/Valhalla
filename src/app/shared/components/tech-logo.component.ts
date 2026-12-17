import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { EcosystemLogoId } from '../../core/models/technology.model';

@Component({
  selector: 'vh-tech-logo',
  standalone: true,
  template: `
    <span class="tech-logo" [attr.aria-label]="name()" [title]="name()">
      @switch (id()) {
        @case ('siemens') {
          <svg viewBox="0 0 120 28" class="logo-svg logo-siemens" aria-hidden="true">
            <text x="60" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="14" letter-spacing="2.4" fill="currentColor">SIEMENS</text>
          </svg>
        }
        @case ('microsoft') {
          <svg viewBox="0 0 132 28" class="logo-svg" aria-hidden="true">
            <rect x="4" y="5" width="8" height="8" fill="currentColor" opacity="0.92" />
            <rect x="13.5" y="5" width="8" height="8" fill="currentColor" opacity="0.72" />
            <rect x="4" y="14.5" width="8" height="8" fill="currentColor" opacity="0.72" />
            <rect x="13.5" y="14.5" width="8" height="8" fill="currentColor" opacity="0.92" />
            <text x="29" y="19.5" font-family="Inter, sans-serif" font-weight="600" font-size="13.5" letter-spacing="0.2" fill="currentColor">Microsoft</text>
          </svg>
        }
        @case ('aws') {
          <svg viewBox="0 0 82 32" class="logo-svg" aria-hidden="true">
            <text x="41" y="17" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="15.5" letter-spacing="0.6" fill="currentColor">aws</text>
            <path d="M19 22.5 C32 27.5, 50 27.5, 62 22" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" />
            <path d="M58 19.8 L63.5 21.8 L60.5 26" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        }
        @case ('google-cloud') {
          <svg viewBox="0 0 144 28" class="logo-svg" aria-hidden="true">
            <text x="72" y="19" text-anchor="middle" font-family="Inter, sans-serif" font-weight="500" font-size="13.5" letter-spacing="0.2" fill="currentColor">Google Cloud</text>
          </svg>
        }
        @case ('oracle') {
          <svg viewBox="0 0 112 28" class="logo-svg" aria-hidden="true">
            <text x="56" y="19" text-anchor="middle" font-family="Space Grotesk, Inter, sans-serif" font-weight="700" font-size="12.5" letter-spacing="2.2" fill="currentColor">ORACLE</text>
          </svg>
        }
        @case ('nvidia') {
          <svg viewBox="0 0 118 28" class="logo-svg" aria-hidden="true">
            <rect x="6" y="7" width="17" height="14" rx="1.5" stroke="currentColor" stroke-width="1.5" fill="none" />
            <path d="M9 15 C12 10, 18 10, 20 14 C17 17, 13 17, 11 14.5 C12.5 13, 15 13, 16.5 14" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" />
            <text x="29" y="19" font-family="Space Grotesk, Inter, sans-serif" font-weight="700" font-size="13" letter-spacing="1.2" fill="currentColor">NVIDIA</text>
          </svg>
        }
        @case ('adobe') {
          <svg viewBox="0 0 104 28" class="logo-svg" aria-hidden="true">
            <rect x="4" y="4" width="20" height="20" rx="2" fill="currentColor" opacity="0.9" />
            <path d="M11 8 L17 20 L14.5 20 L13.2 17.2 L10.2 17.2 L14 10.5 L9.5 20 L7.5 20 Z" fill="#05070a" />
            <text x="31" y="19.5" font-family="Inter, sans-serif" font-weight="700" font-size="14" letter-spacing="0.2" fill="currentColor">Adobe</text>
          </svg>
        }
      }
    </span>
  `,
  styles: `
    .tech-logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: rgba(212, 220, 230, 0.56);
      transition: color 0.3s ease, transform 0.3s ease, filter 0.3s ease;
      user-select: none;
    }

    .tech-logo:hover {
      color: rgba(244, 247, 251, 0.94);
      transform: translateY(-2px);
      filter: drop-shadow(0 0 12px rgba(139, 207, 255, 0.22));
    }

    .logo-svg {
      height: 24px;
      width: auto;
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechLogoComponent {
  readonly id = input.required<EcosystemLogoId>();
  readonly name = input.required<string>();
}
