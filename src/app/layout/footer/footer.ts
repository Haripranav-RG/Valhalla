import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'vh-footer', standalone: true, imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="footer-main"><a class="brand" routerLink="/"><span class="brand-mark">ᛉ</span><span class="brand-copy"><strong>VALHALLA</strong><small>SOFTWARE TECHNOLOGY</small></span></a><p>Engineering intelligence.<br>Building tomorrow.</p><a class="footer-contact" routerLink="/contact">START A CONVERSATION ↗</a></div>
      <div class="footer-bottom"><span>© {{ year }} Valhalla Software Technology.</span><span>ENGINEERED WITH INTENT.</span><div><a routerLink="/">HOME</a><a routerLink="/contact">CONTACT</a></div></div>
    </footer>
  `, changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer { readonly year = new Date().getFullYear(); }
