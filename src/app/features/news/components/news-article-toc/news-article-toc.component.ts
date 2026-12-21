import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SupportedLang } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';

export interface ArticleTocItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly heading: string;
}

@Component({
  selector: 'app-news-article-toc',
  imports: [RouterLink, NtIconComponent],
  template: `
    @if (mode() === 'mobile') {
      <div class="mobile-toc-band" [attr.dir]="dir()">
        <div class="nt-container">
          <button
            type="button"
            class="mobile-toc-toggle"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-toc-panel"
            (click)="toggleMobile.emit()"
          >
            <span class="mobile-toc-meta">
              <span class="mobile-toc-label">
                {{ lang() === 'ar' ? 'محتويات المقال' : 'In this guide' }}
                <span class="toc-count">({{ formatIndex(items().length) }})</span>
              </span>
              <span class="mobile-toc-current">{{ activeHeading() }}</span>
            </span>
            <app-nt-icon
              name="chevron-down"
              class="mobile-toc-chevron"
              [class.is-open]="mobileOpen()"
              [size]="16"
            />
          </button>

          <div
            id="mobile-toc-panel"
            class="mobile-toc-panel"
            [class.is-open]="mobileOpen()"
            [attr.aria-hidden]="!mobileOpen()"
            [attr.inert]="!mobileOpen() ? '' : null"
          >
            <ol class="mobile-toc-list">
              @for (item of items(); track item.id) {
                <li>
                  <a
                    class="mobile-toc-link"
                    [routerLink]="[]"
                    [fragment]="item.id"
                    [class.is-active]="activeSectionId() === item.id"
                    [attr.tabindex]="mobileOpen() ? 0 : -1"
                    (click)="onSelect(item.id, $event)"
                  >
                    <span class="toc-idx" aria-hidden="true">{{ item.indexLabel }}</span>
                    <span>{{ item.heading }}</span>
                  </a>
                </li>
              }
            </ol>
          </div>
        </div>
      </div>
    } @else {
      <aside
        class="article-toc"
        [attr.dir]="dir()"
        [attr.aria-label]="lang() === 'ar' ? 'محتويات المقال' : 'Table of contents'"
      >
        <p class="toc-title">
          {{ lang() === 'ar' ? 'محتويات المقال' : 'IN THIS GUIDE' }}
        </p>
        <ol class="toc-list">
          @for (item of items(); track item.id) {
            <li class="toc-item" [class.is-active]="activeSectionId() === item.id">
              <a
                class="toc-link"
                [routerLink]="[]"
                [fragment]="item.id"
                [attr.aria-current]="activeSectionId() === item.id ? 'location' : null"
                (click)="onSelect(item.id, $event)"
              >
                <span class="toc-idx" aria-hidden="true">{{ item.indexLabel }}</span>
                <span class="toc-text">{{ item.heading }}</span>
              </a>
            </li>
          }
        </ol>

        <div class="toc-utility">
          <a
            class="toc-demo-link"
            [routerLink]="demoRoute()"
            fragment="contact"
            [queryParams]="{ intent: 'demo', topic: 'queue', product: 'Q-Control' }"
            (click)="demoRequested.emit()"
          >
            <span>{{ lang() === 'ar' ? 'اطلب عرضاً لـ Q-Control' : 'Request Q-Control Demo' }}</span>
            <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="14" />
          </a>
        </div>
      </aside>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .mobile-toc-band {
      background: var(--nt-surface-quiet);
    }

    .mobile-toc-toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      width: 100%;
      min-height: 54px;
      padding-block: 0.65rem;
      background: transparent;
      border: 0;
      text-align: start;
      cursor: pointer;
    }

    .mobile-toc-meta {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;
    }

    .mobile-toc-label {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--nt-brand-red-ink);
    }

    .mobile-toc-current {
      font-size: 0.90625rem;
      font-weight: 700;
      color: var(--nt-navy);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mobile-toc-chevron {
      color: var(--nt-navy);
      transition: transform var(--nt-dur-base) var(--nt-ease);
    }

    .mobile-toc-chevron.is-open {
      transform: rotate(180deg);
    }

    .mobile-toc-panel {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transition: grid-template-rows 280ms var(--nt-ease), opacity 220ms var(--nt-ease);
    }

    .mobile-toc-panel.is-open {
      grid-template-rows: 1fr;
      opacity: 1;
    }

    .mobile-toc-list,
    .toc-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .mobile-toc-list {
      overflow: hidden;
    }

    .mobile-toc-panel.is-open .mobile-toc-list {
      border-block-start: 1px solid var(--nt-border);
      padding-block: 0.35rem 0.75rem;
    }

    .mobile-toc-link {
      display: flex;
      align-items: baseline;
      gap: 0.65rem;
      min-height: 44px;
      padding-block: 0.55rem;
      font-size: 0.90625rem;
      font-weight: 500;
      color: var(--nt-text-secondary);
      text-decoration: none;
    }

    .mobile-toc-link.is-active,
    .toc-item.is-active .toc-link {
      color: var(--nt-navy);
      font-weight: 700;
    }

    .article-toc {
      position: sticky;
      top: calc(var(--nt-header-height) + 2rem);
      text-align: start;
    }

    .toc-title {
      margin: 0 0 1rem;
      font-size: var(--nt-eyebrow-size);
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--nt-text-secondary);
    }

    .article-toc[dir='rtl'] .toc-title {
      letter-spacing: 0;
      text-transform: none;
      font-size: 0.84375rem;
    }

    .toc-list {
      border-inline-start: 1px solid var(--nt-border);
    }

    .toc-item {
      position: relative;
    }

    .toc-item::before {
      content: '';
      position: absolute;
      inset-inline-start: -1px;
      inset-block: 0.2rem;
      width: 2px;
      background: var(--nt-navy);
      transform: scaleY(0);
      transition: transform var(--nt-dur-base) var(--nt-ease);
    }

    .toc-item.is-active::before {
      transform: scaleY(1);
    }

    .toc-link {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      padding-block: 0.52rem;
      padding-inline-start: 1rem;
      font-size: 0.84375rem;
      line-height: 1.48;
      font-weight: 500;
      color: var(--nt-text-secondary);
      text-decoration: none;
      transition: color var(--nt-dur-fast) var(--nt-ease);
    }

    .toc-idx,
    .toc-count {
      font-family: var(--nt-font-en-display);
      font-variant-numeric: tabular-nums;
    }

    .toc-idx {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--nt-text-placeholder);
      flex-shrink: 0;
    }

    .toc-item.is-active .toc-idx {
      color: var(--nt-brand-red-ink);
    }

    .toc-utility {
      margin-block-start: 1.5rem;
      padding-block-start: 1.15rem;
      border-block-start: 1px solid var(--nt-border);
    }

    .toc-demo-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      min-height: 44px;
      font-size: 0.84375rem;
      font-weight: 700;
      color: var(--nt-navy);
      text-decoration: none;
      transition: color var(--nt-dur-fast) var(--nt-ease);
    }

    @media (hover: hover) {
      .toc-link:hover {
        color: var(--nt-navy);
      }

      .toc-demo-link:hover {
        color: var(--nt-brand-red-ink);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mobile-toc-panel,
      .mobile-toc-chevron {
        transition: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsArticleTocComponent {
  readonly mode = input<'desktop' | 'mobile'>('desktop');
  readonly items = input.required<readonly ArticleTocItem[]>();
  readonly activeSectionId = input<string>('');
  readonly activeHeading = input<string>('');
  readonly mobileOpen = input<boolean>(false);
  readonly lang = input<SupportedLang>('en');
  readonly dir = input<'ltr' | 'rtl'>('ltr');
  readonly demoRoute = input<string>('/');

  readonly toggleMobile = output<void>();
  readonly sectionSelected = output<string>();
  readonly demoRequested = output<void>();

  protected onSelect(sectionId: string, event: Event): void {
    if (event instanceof MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
    }
    event.preventDefault();
    this.sectionSelected.emit(sectionId);
  }

  protected formatIndex(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }
}
