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
  selector: '[vhMagnetic]',
  standalone: true
})
export class MagneticDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly strength = input<number>(0.22);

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
        const rect = node.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * this.strength();
        const dy = (event.clientY - (rect.top + rect.height / 2)) * this.strength();
        node.style.transition = 'transform 0.16s ease-out';
        node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };

      const onPointerLeave = (): void => {
        node.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
        node.style.transform = 'translate3d(0, 0, 0)';
      };

      node.addEventListener('pointermove', onPointerMove, { passive: true });
      node.addEventListener('pointerleave', onPointerLeave, { passive: true });

      this.destroyRef.onDestroy(() => {
        node.removeEventListener('pointermove', onPointerMove);
        node.removeEventListener('pointerleave', onPointerLeave);
      });
    });
  }
}
