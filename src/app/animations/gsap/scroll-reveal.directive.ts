import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input
} from '@angular/core';
import { PlatformService } from '../../core/services/platform.service';

export type RevealVariant = 'fade-up' | 'text-mask' | 'stagger' | 'divider';

@Directive({
  selector: '[vhReveal]',
  standalone: true
})
export class ScrollRevealDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly vhReveal = input<RevealVariant>('fade-up');
  readonly revealDelay = input<number>(0);

  private cleanup?: () => void;
  private destroyed = false;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.cleanup?.();
    });

    afterNextRender(() => {
      if (!this.platform.isBrowser || this.platform.prefersReducedMotion()) {
        return;
      }
      void this.setupAnimation();
    });
  }

  private async setupAnimation(): Promise<void> {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger')
    ]);
    if (this.destroyed) {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const target = this.el.nativeElement;
    const variant = this.vhReveal();
    const delay = this.revealDelay();

    const ctx = gsap.context(() => {
      if (variant === 'divider') {
        gsap.from(target, {
          scaleX: 0,
          opacity: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: target, start: 'top 92%', once: true }
        });
        return;
      }

      if (variant === 'stagger') {
        const children = Array.from(target.children);
        if (!children.length) {
          return;
        }
        gsap.from(children, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          delay,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: target, start: 'top 86%', once: true }
        });
        return;
      }

      if (variant === 'text-mask') {
        gsap.from(target, {
          y: 28,
          opacity: 0,
          clipPath: 'inset(0 0 28% 0)',
          duration: 0.85,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity,clipPath',
          scrollTrigger: { trigger: target, start: 'top 88%', once: true }
        });
        return;
      }

      gsap.from(target, {
        y: 24,
        opacity: 0,
        duration: 0.78,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: target, start: 'top 88%', once: true }
      });
    }, target);

    this.cleanup = () => ctx.revert();
  }
}
