import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'vh-brand-emblem',
  standalone: true,
  template: `
    <svg
      class="vh-emblem"
      [class.vh-emblem--monolith]="variant() === 'monolith'"
      [class.vh-emblem--animated]="animated()"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <!-- Outer Left Wing -->
      <path
        class="wing-outer"
        d="M14 20 L38 42 L34 46 L18 32 L36 50 L32 54 L22 45 L44 70 L56 85 L56 97 L10 34 Z"
        fill="currentColor"
      />
      <!-- Outer Right Wing -->
      <path
        class="wing-outer"
        d="M106 20 L82 42 L86 46 L102 32 L84 50 L88 54 L98 45 L76 70 L64 85 L64 97 L110 34 Z"
        fill="currentColor"
      />
      <!-- Inner Left & Right Wing Blades -->
      <path
        class="wing-inner"
        d="M27 25 L48 50 L48 64 L27 39 Z"
        fill="currentColor"
      />
      <path
        class="wing-inner"
        d="M93 25 L72 50 L72 64 L93 39 Z"
        fill="currentColor"
      />
      <!-- Central Core Diamond & Chevron -->
      <path
        class="core-diamond"
        d="M60 32 L66 40 L60 48 L54 40 Z"
        fill="currentColor"
      />
      <path
        class="core-chevron"
        d="M44 56 L60 76 L76 56 L76 68 L60 89 L44 68 Z"
        fill="currentColor"
      />
      <path
        class="core-tip"
        d="M52 92 L60 104 L68 92 L60 99 Z"
        fill="currentColor"
      />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 0;
    }

    .vh-emblem {
      display: block;
      color: #f4f7fb;
      filter: drop-shadow(0 0 12px rgba(139, 207, 255, 0.2));
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
    }

    .vh-emblem--monolith {
      color: #05080d;
      filter:
        drop-shadow(0 1px 0 rgba(210, 232, 255, 0.24))
        drop-shadow(0 16px 36px rgba(0, 0, 0, 0.65));
    }

    .vh-emblem--animated {
      animation: emblemSettle 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    @keyframes emblemSettle {
      from {
        opacity: 0;
        transform: translateY(-10px) scale(0.94);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandEmblemComponent {
  readonly size = input<number>(34);
  readonly variant = input<'light' | 'monolith'>('light');
  readonly animated = input<boolean>(false);
}
