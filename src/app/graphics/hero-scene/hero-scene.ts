import {
  AfterRenderRef,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import type * as THREE from 'three';
import { PlatformService } from '../../core/services/platform.service';

@Component({
  selector: 'vh-hero-scene',
  standalone: true,
  template: `
    <div class="hero-backdrop" [class.is-webgl-ready]="webglReady()" aria-hidden="true">
      <div class="sky-atmosphere"></div>
      <div class="mountain-ridge"></div>
      <div class="canyon-wall canyon-wall--left"></div>
      <div class="canyon-wall canyon-wall--right"></div>
      <div class="floor-rings"></div>
      <div class="fallback-monolith"></div>
    </div>
    <div class="hero-canvas" #canvasHost [class.is-visible]="webglReady()" aria-hidden="true"></div>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
    }

    .hero-backdrop,
    .hero-canvas {
      position: absolute;
      inset: 0;
    }

    .hero-canvas {
      opacity: 0;
      transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1);

      &.is-visible {
        opacity: 1;
      }

      :global(canvas) {
        display: block;
        width: 100%;
        height: 100%;
      }
    }

    // Architectural static fallback matching the Valhalla monumental composition
    .hero-backdrop {
      background:
        radial-gradient(ellipse 68% 48% at 54% 26%, rgba(122, 152, 182, 0.42), rgba(32, 49, 68, 0.45) 45%, #06090f 85%),
        #05070a;
      transition: opacity 0.8s ease;

      &.is-webgl-ready {
        opacity: 0.25;
      }
    }

    .sky-atmosphere {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 64% 22%, rgba(212, 226, 242, 0.32), transparent 36%),
        radial-gradient(ellipse 50% 30% at 46% 32%, rgba(108, 138, 168, 0.28), transparent 58%);
    }

    .mountain-ridge {
      position: absolute;
      inset: 38% 15% 28%;
      background: linear-gradient(180deg, rgba(22, 34, 48, 0.65), rgba(7, 11, 17, 0.96));
      clip-path: polygon(0% 100%, 16% 62%, 31% 74%, 49% 38%, 67% 68%, 84% 48%, 100% 100%);
      opacity: 0.72;
    }

    .canyon-wall {
      position: absolute;
      top: -8%;
      bottom: 14%;
      width: 56%;
      background: linear-gradient(150deg, #1b242f 0%, #0d131c 48%, #04070b 100%);
      border-bottom: 1px solid rgba(212, 168, 114, 0.22);
      box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.8);
    }

    .canyon-wall--left {
      left: -6%;
      clip-path: polygon(0 0, 56% 0, 100% 100%, 0 100%);
      background: linear-gradient(125deg, #06090e 15%, #1d2936 52%, #070b11 94%);
    }

    .canyon-wall--right {
      right: -6%;
      clip-path: polygon(44% 0, 100% 0, 100% 100%, 0 100%);
      background: linear-gradient(235deg, #06090e 15%, #233242 52%, #070b11 94%);
    }

    .floor-rings {
      position: absolute;
      left: 50%;
      bottom: 7%;
      width: min(760px, 92vw);
      height: 180px;
      transform: translateX(-50%);
      border-radius: 50%;
      border: 1px solid rgba(139, 207, 255, 0.25);
      background: radial-gradient(ellipse at center, rgba(84, 166, 232, 0.2) 0%, rgba(13, 25, 38, 0.35) 45%, transparent 74%);
      box-shadow:
        0 0 42px rgba(96, 178, 240, 0.14),
        inset 0 0 28px rgba(139, 207, 255, 0.14);
    }

    .fallback-monolith {
      position: absolute;
      left: 50%;
      bottom: 13%;
      width: clamp(130px, 16vw, 210px);
      height: clamp(84px, 10vw, 132px);
      transform: translateX(-50%);
      background: linear-gradient(160deg, #273442 0%, #101720 55%, #05080d 100%);
      clip-path: polygon(16% 100%, 4% 64%, 25% 22%, 52% 4%, 81% 18%, 97% 58%, 85% 100%);
      box-shadow: 0 22px 45px rgba(0, 0, 0, 0.9);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroScene {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platform = inject(PlatformService);
  private readonly destroyRef = inject(DestroyRef);

  readonly webglReady = signal(false);

  private renderRef?: AfterRenderRef;
  private disposeScene?: () => void;
  private destroyed = false;

  constructor() {
    // Isolated to browser post-render so SSR and prerendering never access window or WebGL.
    this.renderRef = afterNextRender(() => {
      if (!this.platform.isBrowser || this.platform.prefersReducedMotion()) {
        return;
      }
      void this.initScene();
    });

    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.renderRef?.destroy();
      this.disposeScene?.();
    });
  }

  private async initScene(): Promise<void> {
    const container = this.host.nativeElement.querySelector<HTMLElement>('.hero-canvas');
    if (!container) {
      return;
    }

    try {
      const three = await import('three');
      if (this.destroyed) {
        return;
      }
      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(resource: T): T => {
        disposables.push(resource);
        return resource;
      };

      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const isCompact = this.platform.isCompactViewport();
      const isTouch = this.platform.isTouchOnlyDevice();

      const scene = new three.Scene();
      scene.fog = new three.FogExp2(0x070c14, 0.032);

      const camera = new three.PerspectiveCamera(isCompact ? 50 : 40, width / height, 0.1, 120);
      const baseCamZ = isCompact ? 13.6 : 11.4;
      const baseCamY = isCompact ? 1.85 : 1.7;
      camera.position.set(0, baseCamY + 0.65, baseCamZ + 2.4);

      const renderer = track(
        new three.WebGLRenderer({
          alpha: true,
          antialias: !isCompact,
          powerPreference: 'high-performance'
        })
      );
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompact ? 1.4 : 1.75));
      renderer.setSize(width, height);
      renderer.outputColorSpace = three.SRGBColorSpace;
      renderer.toneMapping = three.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      container.appendChild(renderer.domElement);

      // Lighting
      scene.add(new three.AmbientLight(0x6c88a6, 0.85));

      const skyLight = new three.DirectionalLight(0xd4e6fa, 2.4);
      skyLight.position.set(4.5, 9.5, -4);
      scene.add(skyLight);

      const fillLight = new three.DirectionalLight(0x527aa4, 1.15);
      fillLight.position.set(-6, 4.5, 6);
      scene.add(fillLight);

      const coreRimLight = new three.PointLight(0x74c6ff, 4.8, 16, 1.7);
      coreRimLight.position.set(0, -1.1, 1.4);
      scene.add(coreRimLight);

      // Atmospheric Cloud & Mountain Backdrop
      const skyTex = track(this.createSkyTexture(three));
      const skyPlane = new three.Mesh(
        track(new three.PlaneGeometry(52, 26)),
        track(
          new three.MeshBasicMaterial({
            map: skyTex,
            transparent: false,
            depthWrite: false,
            fog: false
          })
        )
      );
      skyPlane.position.set(0, 4.2, -22);
      scene.add(skyPlane);

      // Procedural stone/concrete surface texture for monumental walls
      const wallTex = track(this.createStoneTexture(three));
      wallTex.wrapS = three.RepeatWrapping;
      wallTex.wrapT = three.RepeatWrapping;
      wallTex.repeat.set(2.2, 2.2);

      const wallMat = track(
        new three.MeshStandardMaterial({
          color: 0x26313e,
          map: wallTex,
          bumpMap: wallTex,
          bumpScale: 0.08,
          roughness: 0.82,
          metalness: 0.24
        })
      );

      const darkFrameMat = track(
        new three.MeshStandardMaterial({
          color: 0x070b11,
          roughness: 0.68,
          metalness: 0.45
        })
      );

      // Monumental V-Canyon Left & Right Walls
      const wallGeo = track(new three.BoxGeometry(11.5, 13.5, 1.2));
      const leftWall = new three.Mesh(wallGeo, wallMat);
      leftWall.position.set(-6.9, 2.3, -4.5);
      leftWall.rotation.set(0.08, 0.46, -0.52);
      scene.add(leftWall);

      const rightWall = new three.Mesh(wallGeo, wallMat);
      rightWall.position.set(6.9, 2.3, -4.5);
      rightWall.rotation.set(0.08, -0.46, 0.52);
      scene.add(rightWall);

      // Outer obsidian architectural wings framing the viewport
      const frameGeo = track(new three.BoxGeometry(10, 14, 2));
      const leftFrame = new three.Mesh(frameGeo, darkFrameMat);
      leftFrame.position.set(-10.5, 1.8, -1.6);
      leftFrame.rotation.set(0, 0.28, -0.48);
      scene.add(leftFrame);

      const rightFrame = new three.Mesh(frameGeo, darkFrameMat);
      rightFrame.position.set(10.5, 1.8, -1.6);
      rightFrame.rotation.set(0, -0.28, 0.48);
      scene.add(rightFrame);

      // Subtle warm architectural edge rim lines near canyon base corners
      const rimMat = track(
        new three.MeshBasicMaterial({
          color: 0xd4a872,
          transparent: true,
          opacity: 0.35
        })
      );
      const rimGeo = track(new three.BoxGeometry(0.04, 5.2, 0.04));
      const leftRim = new three.Mesh(rimGeo, rimMat);
      leftRim.position.set(-4.35, -0.25, -2.5);
      leftRim.rotation.z = -0.52;
      scene.add(leftRim);

      const rightRim = new three.Mesh(rimGeo, rimMat);
      rightRim.position.set(4.35, -0.25, -2.5);
      rightRim.rotation.z = 0.52;
      scene.add(rightRim);

      // Stepped side terraces
      const stepMat = track(
        new three.MeshStandardMaterial({
          color: 0x0b1119,
          roughness: 0.45,
          metalness: 0.65
        })
      );
      for (let i = 0; i < 3; i++) {
        const stepGeo = track(new three.BoxGeometry(5.5 - i * 0.6, 0.16, 4.5 - i * 0.4));
        const leftStep = new three.Mesh(stepGeo, stepMat);
        leftStep.position.set(-7.6 + i * 0.45, -1.78 + i * 0.18, 0.6 - i * 0.5);
        scene.add(leftStep);

        const rightStep = new three.Mesh(stepGeo, stepMat);
        rightStep.position.set(7.6 - i * 0.45, -1.78 + i * 0.18, 0.6 - i * 0.5);
        scene.add(rightStep);
      }

      // Dark reflective metallic-stone floor
      const floorGeo = track(new three.PlaneGeometry(46, 36));
      const floorMat = track(
        new three.MeshStandardMaterial({
          color: 0x09101a,
          roughness: 0.24,
          metalness: 0.84
        })
      );
      const floor = new three.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -1.92, 0);
      scene.add(floor);

      // Glowing concentric circuit rings on the floor around the monolith
      const ringGroup = new three.Group();
      ringGroup.position.set(0, -1.9, 1.35);

      const innerRing = new three.Mesh(
        track(new three.RingGeometry(1.38, 1.44, 72)),
        track(
          new three.MeshBasicMaterial({
            color: 0x76c8ff,
            transparent: true,
            opacity: 0.48,
            side: three.DoubleSide
          })
        )
      );
      innerRing.rotation.x = -Math.PI / 2;
      ringGroup.add(innerRing);

      const outerRing = new three.Mesh(
        track(new three.RingGeometry(2.15, 2.2, 84)),
        track(
          new three.MeshBasicMaterial({
            color: 0x56a8e8,
            transparent: true,
            opacity: 0.28,
            side: three.DoubleSide
          })
        )
      );
      outerRing.rotation.x = -Math.PI / 2;
      ringGroup.add(outerRing);

      const circuitGlowDisc = new three.Mesh(
        track(new three.CircleGeometry(3.2, 64)),
        track(
          new three.MeshBasicMaterial({
            map: track(this.createCircuitGlowTexture(three)),
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
            blending: three.AdditiveBlending
          })
        )
      );
      circuitGlowDisc.rotation.x = -Math.PI / 2;
      circuitGlowDisc.position.y = 0.005;
      ringGroup.add(circuitGlowDisc);
      scene.add(ringGroup);

      // Sculpted dark basalt monolith boulder resting inside the center ring
      const boulderGeo = track(this.createMonolithGeometry(three));
      const boulderMat = track(
        new three.MeshStandardMaterial({
          color: 0x161d26,
          map: wallTex,
          bumpMap: wallTex,
          bumpScale: 0.05,
          roughness: 0.72,
          metalness: 0.32,
          flatShading: true
        })
      );
      const monolith = new three.Mesh(boulderGeo, boulderMat);
      monolith.position.set(0, -1.26, 1.35);
      monolith.scale.set(1.25, 0.76, 0.98);
      scene.add(monolith);

      // Subtle floating atmospheric dust motes
      const particleCount = isCompact ? 60 : 170;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = -1.6 + Math.random() * 7.5;
        positions[i * 3 + 2] = -6 + Math.random() * 11;
      }
      const particleGeo = track(new three.BufferGeometry());
      particleGeo.setAttribute('position', new three.BufferAttribute(positions, 3));
      const particleMat = track(
        new three.PointsMaterial({
          color: 0x9ed7ff,
          size: isCompact ? 0.045 : 0.036,
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
          blending: three.AdditiveBlending
        })
      );
      const particles = new three.Points(particleGeo, particleMat);
      scene.add(particles);

      // Pointer parallax state + intro glide
      let pointerX = 0;
      let pointerY = 0;
      let currentCamX = 0;
      let currentCamY = baseCamY + 0.65;
      let currentCamZ = baseCamZ + 2.4;
      let elapsed = 0;
      let rafId = 0;
      let inView = true;
      let tabVisible = !document.hidden;

      const onPointerMove = (event: PointerEvent): void => {
        if (isTouch || event.pointerType === 'touch') {
          return;
        }
        pointerX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointerY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };

      const onResize = (): void => {
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        const compact = w <= 768;
        camera.fov = compact ? 50 : 40;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          syncLoop();
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(this.host.nativeElement);

      const onVisibilityChange = (): void => {
        tabVisible = !document.hidden;
        syncLoop();
      };

      const onContextLost = (event: Event): void => {
        event.preventDefault();
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        this.webglReady.set(false);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      const renderFrame = (): void => {
        elapsed += 0.016;
        const introFactor = Math.min(elapsed / 1.8, 1);
        const easeOut = 1 - Math.pow(1 - introFactor, 3);

        const targetX = pointerX * (isCompact ? 0.25 : 0.65);
        const targetY =
          baseCamY + (1 - easeOut) * 0.65 - pointerY * (isCompact ? 0.14 : 0.34);
        const targetZ = baseCamZ + (1 - easeOut) * 2.4;

        currentCamX += (targetX - currentCamX) * 0.045;
        currentCamY += (targetY - currentCamY) * 0.045;
        currentCamZ += (targetZ - currentCamZ) * 0.045;

        camera.position.set(currentCamX, currentCamY, currentCamZ);
        camera.lookAt(currentCamX * 0.25, 0.38, -2.5);

        ringGroup.rotation.y = elapsed * 0.06;
        circuitGlowDisc.material.opacity = 0.46 + Math.sin(elapsed * 1.4) * 0.1;
        particles.rotation.y = elapsed * 0.015;
        particles.position.y = Math.sin(elapsed * 0.45) * 0.08;

        renderer.render(scene, camera);

        if (inView && tabVisible) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          rafId = 0;
        }
      };

      const syncLoop = (): void => {
        if (inView && tabVisible && rafId === 0) {
          rafId = requestAnimationFrame(renderFrame);
        } else if ((!inView || !tabVisible) && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      // Render first frame immediately and trigger reveal
      renderer.render(scene, camera);
      this.webglReady.set(true);
      syncLoop();

      this.disposeScene = () => {
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
        }
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        scene.clear();
        for (const item of disposables) {
          item.dispose();
        }
        renderer.domElement.remove();
      };
    } catch {
      // Static CSS architectural fallback remains visible automatically.
    }
  }

  private createMonolithGeometry(three: typeof THREE): THREE.BufferGeometry {
    const geo = new three.IcosahedronGeometry(1.05, 3);
    const pos = geo.attributes['position'];
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const wave =
        Math.sin(vx * 3.1 + vy * 2.4) * 0.11 +
        Math.cos(vz * 3.7 - vx * 1.9) * 0.09 +
        Math.sin(vy * 5.2 + vz * 2.8) * 0.05;
      const flatBase = vy < -0.45 ? 0.68 : 1;
      const scale = 1 + wave;
      pos.setXYZ(i, vx * scale, vy * scale * flatBase, vz * scale);
    }
    geo.computeVertexNormals();
    return geo;
  }

  private createSkyTexture(three: typeof THREE): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, '#0a111a');
      grad.addColorStop(0.32, '#223346');
      grad.addColorStop(0.58, '#465e77');
      grad.addColorStop(0.76, '#1f2e3f');
      grad.addColorStop(1, '#060a10');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);

      // Sunlit storm cloud bloom on the upper right gap
      const cloudDefs = [
        { x: 690, y: 170, r: 210, c: 'rgba(218, 229, 240, 0.36)' },
        { x: 610, y: 210, r: 170, c: 'rgba(155, 180, 206, 0.28)' },
        { x: 770, y: 230, r: 150, c: 'rgba(195, 212, 228, 0.24)' },
        { x: 430, y: 195, r: 190, c: 'rgba(72, 98, 126, 0.34)' },
        { x: 520, y: 260, r: 230, c: 'rgba(110, 144, 178, 0.22)' }
      ];
      for (const cloud of cloudDefs) {
        const rg = ctx.createRadialGradient(cloud.x, cloud.y, 10, cloud.x, cloud.y, cloud.r);
        rg.addColorStop(0, cloud.c);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, 1024, 512);
      }

      // Distant hazy mountain peaks inside the canyon opening
      ctx.fillStyle = 'rgba(16, 26, 38, 0.72)';
      ctx.beginPath();
      ctx.moveTo(160, 420);
      ctx.lineTo(290, 315);
      ctx.lineTo(390, 355);
      ctx.lineTo(505, 272);
      ctx.lineTo(625, 342);
      ctx.lineTo(745, 294);
      ctx.lineTo(880, 420);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new three.CanvasTexture(canvas);
    tex.colorSpace = three.SRGBColorSpace;
    return tex;
  }

  private createStoneTexture(three: typeof THREE): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#5c6672';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1600; i++) {
        const x = (i * 73) % 256;
        const y = (i * 139) % 256;
        const shade = i % 3 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.14)';
        ctx.fillStyle = shade;
        ctx.fillRect(x, y, 3, 2);
      }
      ctx.strokeStyle = 'rgba(12, 18, 24, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (i * 23) % 256);
        ctx.lineTo(256, ((i * 23) + 18) % 256);
        ctx.stroke();
      }
    }
    return new three.CanvasTexture(canvas);
  }

  private createCircuitGlowTexture(three: typeof THREE): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const cx = 256;
      const cy = 256;
      const glow = ctx.createRadialGradient(cx, cy, 40, cx, cy, 240);
      glow.addColorStop(0, 'rgba(139, 207, 255, 0.35)');
      glow.addColorStop(0.55, 'rgba(72, 152, 224, 0.16)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 512);

      ctx.strokeStyle = 'rgba(139, 207, 255, 0.45)';
      ctx.lineWidth = 1.5;
      for (const radius of [98, 138, 178, 214]) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Radial architectural circuit traces
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 98, cy + Math.sin(angle) * 98);
        ctx.lineTo(cx + Math.cos(angle) * 214, cy + Math.sin(angle) * 214);
        ctx.stroke();
      }
    }
    return new three.CanvasTexture(canvas);
  }
}
