import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'vh-header', standalone: true, imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header" [class.is-scrolled]="scrolled()">
      <a class="brand" routerLink="/" aria-label="Valhalla home" (click)="closeMenu()">
        <span class="brand-mark" aria-hidden="true">ᛉ</span><span class="brand-copy"><strong>VALHALLA</strong><small>SOFTWARE TECHNOLOGY</small></span>
      </a>
      <button class="menu-toggle" type="button" [attr.aria-expanded]="menuOpen()" aria-label="Toggle navigation" (click)="menuOpen.update(v => !v)"><span></span><span></span></button>
      <nav class="main-nav" [class.is-open]="menuOpen()" aria-label="Main navigation">
        @for (item of navigation; track item.path) { <a [routerLink]="item.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: item.path === '/' }" (click)="closeMenu()">{{ item.label }}</a> }
      </nav>
      <a class="header-cta" routerLink="/contact">LET'S BUILD <span aria-hidden="true">↗</span></a>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly navigation = [
    { label: 'HOME', path: '/' }, { label: 'ABOUT', path: '/about' }, { label: 'SERVICES', path: '/services' },
    { label: 'SOLUTIONS', path: '/solutions' }, { label: 'WORK', path: '/work' }, { label: 'INSIGHTS', path: '/insights' },
    { label: 'CAREERS', path: '/careers' }, { label: 'CONTACT', path: '/contact' }
  ];
  @HostListener('window:scroll') onScroll(): void { this.scrolled.set(window.scrollY > 24); }
  closeMenu(): void { this.menuOpen.set(false); }
}
