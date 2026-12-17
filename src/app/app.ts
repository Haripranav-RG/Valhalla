import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { ScrollProgressComponent } from './shared/components/scroll-progress.component';

@Component({
  selector: 'vh-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, ScrollProgressComponent],
  template: `
    <a class="skip-link" href="#main-content">SKIP TO CONTENT</a>
    <vh-scroll-progress />
    <vh-header />
    <main id="main-content" class="route-stage">
      <router-outlet />
    </main>
    <vh-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {}
