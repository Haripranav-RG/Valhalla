import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input
} from '@angular/core';
import { PlatformService } from '../../core/services/platform.service';

@Directive({
  selector: '[vhTiltSpotlight]',
  standalone: true
})
export class TiltSpotlightDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly tiltIntensity = input<number>(6);
  readonly tiltLift = input<number>(10);

  private rafId = 0;

  constructor() {
    afterNextRender(() => {
      if (
        !this.platform.isBrowser ||
        this.platform.prefersReducedMotion() ||
        this.platform.isTouchOnlyDevice()
      ) {
        return;
      }

      const node = this.el.nativeElement;
      const onPointerMove = (event: PointerEvent): void => {
        if (event.pointerType === 'touch') {
          return;
        }
        cancelAnimationFrame(this.rafId);
        this.rafId = requestAnimationFrame(() => {
          const rect = node.getBoundingClientRect();
          if (!rect.width || !rect.height) {
            return;
          }
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const px = x / rect.width - 0.5;
          const py = y / rect.height - 0.5;
          const maxTilt = this.tiltIntensity();
          const rx = (-py * maxTilt).toFixed(2);
          const ry = (px * maxTilt).toFixed(2);
          const lift = this.tiltLift();

          node.style.setProperty('--mx', `${x.toFixed(1)}px`);
          node.style.setProperty('--my', `${y.toFixed(1)}px`);
          node.style.setProperty('--spotlight-opacity', '1');
          node.style.transition = 'transform 0.14s ease-out, border-color 0.35s ease, box-shadow 0.35s ease';
          node.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${lift}px)`;
        });
      };

      const onPointerLeave = (): void => {
        cancelAnimationFrame(this.rafId);
        node.style.setProperty('--spotlight-opacity', '0');
        node.style.transition =
          'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease';
        node.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      };

      node.addEventListener('pointermove', onPointerMove, { passive: true });
      node.addEventListener('pointerleave', onPointerLeave, { passive: true });

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(this.rafId);
        node.removeEventListener('pointermove', onPointerMove);
        node.removeEventListener('pointerleave', onPointerLeave);
      });
    });
  }
}
