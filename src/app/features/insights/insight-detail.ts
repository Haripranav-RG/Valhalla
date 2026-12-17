import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SeoService } from '../../core/services/seo.service';
import { INSIGHTS } from '../../data/domain.data';
import { IconComponent } from '../../shared/components/icon.component';

@Component({
  selector: 'vh-insight-detail',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    @if (article(); as post) {
      <section class="inner-hero">
        <div class="container">
          <a class="back-link" routerLink="/insights">
            <vh-icon name="chevron-right" [size]="14" />
            <span>ALL INSIGHTS</span>
          </a>

          <div class="article-meta">
            <span>{{ post.category }}</span>
            <span>{{ post.readTime }}</span>
            <span>{{ post.statusLabel }}</span>
          </div>

          <h1 class="page-hero-title article-title">{{ post.title }}</h1>
          <p class="section-lead article-lead">{{ post.excerpt }}</p>
        </div>
      </section>

      <section class="section-pad article-body">
        <div class="container article-grid">
          <div class="article-prose">
            @for (section of post.sections; track section.heading) {
              <article class="prose-block">
                <h2>{{ section.heading }}</h2>
                <p>{{ section.body }}</p>
              </article>
            }
          </div>

          <aside class="takeaways-card">
            <span class="aside-label">KEY TAKEAWAYS</span>
            <ul>
              @for (point of post.keyTakeaways; track point) {
                <li>
                  <vh-icon name="check" [size]="15" />
                  <span>{{ point }}</span>
                </li>
              }
            </ul>
          </aside>
        </div>
      </section>
    } @else {
      <section class="inner-hero">
        <div class="container">
          <h1 class="page-hero-title">Article not found.</h1>
          <a class="vh-btn-outline" routerLink="/insights">RETURN TO INSIGHTS</a>
        </div>
      </section>
    }
  `,
  styles: `
    @use 'variables/colors' as *;
    @use 'variables/typography' as *;
    @use 'variables/spacing' as *;
    @use 'mixins/effects' as *;

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin-bottom: 1.75rem;
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.16em;
      color: $color-muted;

      :global(svg) {
        transform: rotate(180deg);
      }

      &:hover {
        color: $color-ice;
      }
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 1.25rem;
      font-family: $font-mono;
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    .article-title {
      font-size: clamp(2.2rem, 4.8vw, 4.2rem);
      max-width: 22ch;
    }

    .article-lead {
      max-width: 60ch;
    }

    .article-body {
      background: $color-void;
    }

    .article-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      gap: clamp(2rem, 5vw, 4.5rem);
      align-items: start;
    }

    .article-prose {
      display: grid;
      gap: 2.25rem;
    }

    .prose-block {
      h2 {
        margin: 0 0 0.85rem;
        font-family: $font-display;
        font-size: 1.55rem;
        font-weight: 500;
      }

      p {
        margin: 0;
        color: $color-silver;
        font-size: 0.98rem;
        line-height: 1.85;
      }
    }

    .takeaways-card {
      @include architectural-card;
      padding: 2rem;
      display: grid;
      gap: 1.1rem;

      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.95rem;
      }

      li {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        color: $color-muted;
        font-size: 0.88rem;
        line-height: 1.65;

        :global(vh-icon) {
          color: $color-ice;
          margin-top: 0.2rem;
        }
      }
    }

    .aside-label {
      font-family: $font-mono;
      font-size: 0.6rem;
      letter-spacing: 0.18em;
      color: $color-ice;
    }

    @media (max-width: $bp-tablet) {
      .article-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InsightDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly article = computed(() =>
    INSIGHTS.find((item) => item.slug === this.slug())
  );

  constructor() {
    effect(() => {
      const current = this.article();
      if (current) {
        this.seo.update({
          title: `${current.title} | Insights | Valhalla`,
          description: current.excerpt,
          path: `/insights/${current.slug}`,
          type: 'article'
        });
      }
    });
  }
}
