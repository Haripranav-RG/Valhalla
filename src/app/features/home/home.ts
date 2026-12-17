import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroScene } from '../../graphics/hero-scene/hero-scene';
import { SERVICES } from '../../data/services.data';

@Component({ selector: 'vh-home', standalone: true, imports: [RouterLink, HeroScene], template: `
  <section class="hero section-shell">
    <vh-hero-scene />
    <div class="hero-vignette"></div>
    <div class="hero-content">
      <div class="hero-emblem" aria-hidden="true">ᛉ</div>
      <p class="eyebrow"><span></span> INNOVATE. BUILD. ASCEND.</p>
      <h1>VALHALLA</h1>
      <p class="hero-subtitle">ENGINEERING THE FUTURE. ELEVATING HUMAN POTENTIAL.</p>
      <p class="hero-description">We partner with ambitious organizations to design and build intelligent software, AI systems and digital experiences that create lasting impact.</p>
      <a class="text-link" routerLink="/work">EXPLORE OUR WORK <span>⟶</span></a>
    </div>
    <div class="hero-index"><span>01</span><span>02</span><span>03</span><span>04</span></div>
    <span class="scroll-cue">SCROLL TO DISCOVER <span>↓</span></span>
    <div class="hero-bottom-line"><span>SOFTWARE ENGINEERING</span><span>INTELLIGENT SYSTEMS</span><span>SECURE. SCALABLE. FUTURE-READY.</span></div>
  </section>
  <section class="intro section-pad"><p class="eyebrow">01 / OUR MINDSET</p><div class="intro-grid"><h2>Technology is not the destination.<br><em>Progress is.</em></h2><p>We bring engineering discipline and creative thinking together to solve meaningful problems. Our focus is building technology that works in the real world—and keeps working as the world changes.</p></div></section>
  <section class="services-section section-pad"><div class="section-heading"><div><p class="eyebrow">02 / WHAT WE DO</p><h2>Built to move<br><em>business forward.</em></h2></div><a class="text-link" routerLink="/services">ALL CAPABILITIES ↗</a></div><div class="service-grid">@for (service of services; track service.id; let i = $index) {<a class="service-card" [routerLink]="service.route"><span class="card-number">0{{ i + 1 }}</span><span class="card-icon">✳</span><h3>{{ service.title }}</h3><p>{{ service.description }}</p><span class="card-link">EXPLORE <b>↗</b></span></a>}</div></section>
  <section class="statement-section"><div class="statement-orb"></div><p class="eyebrow">03 / THE VALHALLA STANDARD</p><h2>Think beyond<br>the <em>expected.</em></h2><p>Clarity in strategy. Precision in engineering. Purpose in every product.</p></section>
  <section class="work-teaser section-pad"><div><p class="eyebrow">04 / SELECTED WORK</p><h2>Ideas deserve<br><em>exceptional execution.</em></h2></div><a class="outline-link" routerLink="/work">DISCOVER OUR WORK <span>↗</span></a></section>
  <section class="contact-band"><p class="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p><h2>Let's build<br><em>what's next.</em></h2><a class="light-button" routerLink="/contact">START A CONVERSATION ↗</a></section>
`, changeDetection: ChangeDetectionStrategy.OnPush })
export class Home { readonly services = SERVICES; }
