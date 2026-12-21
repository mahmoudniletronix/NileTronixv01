import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { SupportedLang } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { NewsImage } from '../../models/news-article.model';

@Component({
  selector: 'app-news-image-lightbox',
  imports: [NtIconComponent],
  template: `
    @if (image(); as lbImg) {
      <div
        class="lightbox-backdrop"
        [attr.dir]="dir()"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="lang() === 'ar' ? lbImg.alt.ar : lbImg.alt.en"
        (click)="closed.emit()"
      >
        <div class="lightbox-shell" (click)="$event.stopPropagation()">
          <div class="lightbox-bar">
            <span class="lightbox-counter" dir="ltr">
              {{ formatIndex(index() + 1) }} / {{ formatIndex(total()) }}
            </span>
            <button
              #closeBtn
              type="button"
              class="lightbox-icon-btn"
              [attr.aria-label]="lang() === 'ar' ? 'إغلاق العرض المكبر' : 'Close fullscreen image'"
              (click)="closed.emit()"
            >
              <app-nt-icon name="close" [size]="18" />
            </button>
          </div>

          <div class="lightbox-media">
            <img
              class="lightbox-img"
              [src]="lbImg.src"
              [alt]="lang() === 'ar' ? lbImg.alt.ar : lbImg.alt.en"
              [width]="lbImg.width"
              [height]="lbImg.height"
            />
          </div>

          <div class="lightbox-footer">
            <p class="lightbox-caption">
              {{ lang() === 'ar' ? lbImg.alt.ar : lbImg.alt.en }}
            </p>
            @if (total() > 1) {
              <div class="lightbox-arrows">
                <button
                  type="button"
                  class="lightbox-icon-btn"
                  [attr.aria-label]="lang() === 'ar' ? 'الصورة السابقة' : 'Previous image'"
                  (click)="prevRequested.emit()"
                >
                  <app-nt-icon name="arrow-left" class="nt-dir-icon" [size]="16" />
                </button>
                <button
                  type="button"
                  class="lightbox-icon-btn"
                  [attr.aria-label]="lang() === 'ar' ? 'الصورة التالية' : 'Next image'"
                  (click)="nextRequested.emit()"
                >
                  <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="16" />
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .lightbox-backdrop {
      position: fixed;
      inset: 0;
      z-index: 300;
      background: rgba(10, 25, 36, 0.94);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(1rem, 3vw, 2.5rem);
      animation: ntFadeIn 200ms var(--nt-ease);
    }

    .lightbox-shell {
      width: min(1240px, 100%);
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      color: var(--nt-text-on-dark);
    }

    .lightbox-bar,
    .lightbox-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .lightbox-counter {
      font-family: var(--nt-font-en-display);
      font-variant-numeric: tabular-nums;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--nt-silver-on-dark);
    }

    .lightbox-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      border: 0;
      color: var(--nt-text-on-dark);
      cursor: pointer;
      transition: background-color var(--nt-dur-fast) var(--nt-ease);
    }

    .lightbox-media {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .lightbox-img {
      max-width: 100%;
      max-height: 74vh;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: var(--nt-radius-sm);
    }

    .lightbox-caption {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.55;
      color: var(--nt-text-on-dark-muted);
    }

    .lightbox-arrows {
      display: inline-flex;
      gap: 0.5rem;
      flex-shrink: 0;
    }

    @media (hover: hover) {
      .lightbox-icon-btn:hover {
        background: rgba(255, 255, 255, 0.24);
      }
    }

    @media (max-width: 767px) {
      .lightbox-footer {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsImageLightboxComponent {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly closeBtnRef = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private previousFocusedEl: HTMLElement | null = null;

  readonly image = input<NewsImage | null>(null);
  readonly index = input<number>(0);
  readonly total = input<number>(0);
  readonly lang = input<SupportedLang>('en');
  readonly dir = input<'ltr' | 'rtl'>('ltr');

  readonly closed = output<void>();
  readonly prevRequested = output<void>();
  readonly nextRequested = output<void>();

  constructor() {
    effect(() => {
      const active = this.image();
      if (!this.isBrowser) return;

      if (active) {
        if (!this.previousFocusedEl) {
          this.previousFocusedEl = this.document.activeElement as HTMLElement | null;
        }
        queueMicrotask(() => {
          this.closeBtnRef()?.nativeElement?.focus();
        });
      } else if (this.previousFocusedEl) {
        const prev = this.previousFocusedEl;
        this.previousFocusedEl = null;
        if (typeof prev.focus === 'function') {
          queueMicrotask(() => prev.focus());
        }
      }
    });
  }

  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (!this.image()) return;

    if (event.key === 'Escape') {
      this.closed.emit();
    } else if (event.key === 'ArrowRight') {
      if (this.dir() === 'rtl') {
        this.prevRequested.emit();
      } else {
        this.nextRequested.emit();
      }
    } else if (event.key === 'ArrowLeft') {
      if (this.dir() === 'rtl') {
        this.nextRequested.emit();
      } else {
        this.prevRequested.emit();
      }
    }
  }

  protected formatIndex(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }
}
