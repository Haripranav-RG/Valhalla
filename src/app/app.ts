import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'vh-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  template: `
    <vh-header />
    <main id="main-content"><router-outlet /></main>
    <vh-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {}
