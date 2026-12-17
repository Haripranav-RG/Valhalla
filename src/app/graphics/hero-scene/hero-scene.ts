import { AfterRenderRef, ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';

@Component({
  selector: 'vh-hero-scene', standalone: true,
  template: `<div class="hero-canvas" #host aria-hidden="true"></div><div class="hero-fallback" aria-hidden="true"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroScene {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly ready = signal(false);
  private rendererCleanup?: () => void;
  private readonly renderRef: AfterRenderRef;

  constructor() {
    // afterNextRender does not execute during SSR/prerendering; browser-only WebGL stays isolated.
    this.renderRef = afterNextRender(() => { void this.initializeScene(); });
  }

  private async initializeScene(): Promise<void> {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      const THREE = await import('three');
      const element = this.host.nativeElement.querySelector<HTMLElement>('.hero-canvas');
      if (!element) return;
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x070d16, 0.035);
      const camera = new THREE.PerspectiveCamera(42, element.clientWidth / Math.max(element.clientHeight, 1), 0.1, 100);
      camera.position.set(0, 2.2, 9);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.setSize(element.clientWidth, element.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      element.appendChild(renderer.domElement);
      scene.add(new THREE.AmbientLight(0x9ab7d4, 1.1));
      const key = new THREE.DirectionalLight(0xd8eaff, 2.2); key.position.set(-3, 6, 5); scene.add(key);
      const geometry = new THREE.IcosahedronGeometry(1.15, 1);
      const material = new THREE.MeshStandardMaterial({ color: 0x26384b, metalness: 0.78, roughness: 0.34, flatShading: true });
      const monolith = new THREE.Mesh(geometry, material); monolith.position.set(0, -1.05, 0); monolith.scale.set(1.25, 0.7, 0.9); scene.add(monolith);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(5, 64), new THREE.MeshStandardMaterial({ color: 0x0a1420, metalness: 0.65, roughness: 0.4 }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -1.65; scene.add(floor);
      let frame = 0; let animationId = 0;
      const resize = (): void => { const w = element.clientWidth; const h = Math.max(element.clientHeight, 1); camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
      const observer = new ResizeObserver(resize); observer.observe(element);
      const animate = (): void => { frame += 0.003; monolith.rotation.y = Math.sin(frame) * 0.12; monolith.rotation.x = Math.cos(frame * 0.7) * 0.035; renderer.render(scene, camera); animationId = requestAnimationFrame(animate); };
      animate(); this.ready.set(true);
      this.rendererCleanup = () => { cancelAnimationFrame(animationId); observer.disconnect(); geometry.dispose(); material.dispose(); floor.geometry.dispose(); (floor.material as THREE.Material).dispose(); renderer.dispose(); renderer.domElement.remove(); };
    } catch { /* Keep the CSS fallback visible when WebGL is unavailable. */ }
  }

  ngOnDestroy(): void { this.renderRef.destroy(); this.rendererCleanup?.(); }
}
