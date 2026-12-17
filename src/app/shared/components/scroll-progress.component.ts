import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import { PlatformService } from '../../core/services/platform.service';

@Component({
  selector: 'vh-scroll-progress',
  standalone: true,
  template: `
    <div class="scroll-track" aria-hidden="true">
      <div class="scroll-fill" [style.transform]="'scaleX(' + progress() + ')'"></div>
    </div>
  `,
  styles: `
    .scroll-track {
      position: fixed;
      inset: 0 0 auto;
      height: 2px;
      z-index: 70;
      pointer-events: none;
      background: transparent;
    }

    .scroll-fill {
      height: 100%;
      width: 100%;
      transform-origin: left center;
      background: linear-gradient(90deg, rgba(139, 207, 255, 0.35), #8bcfff, #d8eeff);
      box-shadow: 0 0 10px rgba(139, 207, 255, 0.65);
      transition: transform 0.08s linear;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollProgressComponent {
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);
  readonly progress = signal(0);

  constructor() {
    afterNextRender(() => {
      if (!this.platform.isBrowser) {
        return;
      }
      const update = (): void => {
        const doc = this.platform.documentRef.documentElement;
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        this.progress.set(Math.min(1, Math.max(0, window.scrollY / max)));
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
    });
  }
}
