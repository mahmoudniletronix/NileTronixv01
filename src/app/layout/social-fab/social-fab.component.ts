import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { COMPANY_PHONES } from '../../core/contact/company-contact';
import { LanguageService } from '../../core/i18n/language.service';
import { NtIconComponent, NtIconName } from '../../shared/ui/nt-icon.component';

export interface SocialFabItem {
  readonly id: 'whatsapp' | 'instagram' | 'facebook' | 'linkedin';
  readonly icon: NtIconName;
  readonly labelEn: string;
  readonly labelAr: string;
  readonly href: string;
  readonly brandColor: string;
  readonly brandBg: string;
  readonly cos: number;
  readonly sin: number;
}

const makeItem = (
  id: SocialFabItem['id'],
  icon: NtIconName,
  labelEn: string,
  labelAr: string,
  href: string,
  brandColor: string,
  brandBg: string,
  angleDeg: number
): SocialFabItem => {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    id,
    icon,
    labelEn,
    labelAr,
    href,
    brandColor,
    brandBg,
    cos: Number(Math.cos(rad).toFixed(4)),
    sin: Number((-Math.sin(rad)).toFixed(4)),
  };
};

const SOCIAL_ITEMS: readonly SocialFabItem[] = [
  makeItem(
    'whatsapp',
    'whatsapp',
    'WhatsApp',
    'واتساب',
    COMPANY_PHONES[0].whatsapp,
    '#25d366',
    '#25d366',
    90
  ),
  makeItem(
    'instagram',
    'instagram',
    'Instagram',
    'إنستجرام',
    'https://www.instagram.com/niletronix',
    '#dd2a7b',
    'linear-gradient(135deg, #f58529 0%, #dd2a7b 52%, #8134af 100%)',
    120
  ),
  makeItem(
    'facebook',
    'facebook',
    'Facebook',
    'فيسبوك',
    'https://www.facebook.com/niletronix',
    '#1877f2',
    '#1877f2',
    150
  ),
  makeItem(
    'linkedin',
    'linkedin',
    'LinkedIn',
    'لينكدإن',
    'https://www.linkedin.com/company/niletronix',
    '#0a66c2',
    '#0a66c2',
    180
  ),
];

@Component({
  selector: 'app-social-fab',
  imports: [NtIconComponent],
  template: `
    <div
      class="social-fab-wrap"
      [class.is-open]="isOpen()"
    >
      <!-- Semicircle Fanned Social Icons -->
      <div
        class="social-arc"
        role="menu"
        [attr.aria-hidden]="!isOpen()"
      >
        @for (item of items; track item.id; let idx = $index) {
          <a
            class="arc-btn"
            role="menuitem"
            [href]="item.href"
            target="_blank"
            rel="noopener noreferrer"
            [style.--brand-color]="item.brandColor"
            [style.--brand-bg]="item.brandBg"
            [style.--arc-cos]="item.cos"
            [style.--arc-sin]="item.sin"
            [style.--arc-open-delay]="idx * 50 + 'ms'"
            [style.--arc-close-delay]="(items.length - 1 - idx) * 28 + 'ms'"
            [attr.aria-label]="lang() === 'ar' ? item.labelAr : item.labelEn"
            [attr.title]="lang() === 'ar' ? item.labelAr : item.labelEn"
            [attr.tabindex]="isOpen() ? 0 : -1"
            (click)="close()"
          >
            <app-nt-icon [name]="item.icon" [size]="18" />
          </a>
        }
      </div>

      <!-- Main Floating Social Toggle Button (Restrained Niletronix Identity) -->
      <button
        type="button"
        class="fab-trigger"
        [class.is-open]="isOpen()"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-label]="
          isOpen()
            ? (lang() === 'ar' ? 'إغلاق روابط التواصل' : 'Close social links')
            : (lang() === 'ar' ? 'تواصل معنا عبر السوشيال ميديا' : 'Connect on social media')
        "
        (click)="toggle()"
      >
        @if (isOpen()) {
          <app-nt-icon name="close" class="fab-icon is-close" [size]="16" />
        } @else {
          @for (iconName of cycleIcons; track iconName; let idx = $index) {
            <app-nt-icon
              [name]="iconName"
              class="fab-icon cycle-icon"
              [class.is-current]="idx === activeIconIndex()"
              [size]="17"
            />
          }
        }
      </button>
    </div>
  `,
  styles: `
    .social-fab-wrap {
      position: fixed;
      inset-block-end: 4.15rem;
      inset-inline-end: 0.65rem;
      z-index: 155;
      width: 38px;
      height: 38px;
      --arc-radius: 96px;
      --arc-dir: 1;
    }

    :host-context([dir='rtl']) .social-fab-wrap {
      --arc-dir: -1;
    }

    .social-arc {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .arc-btn {
      position: absolute;
      inset: 0;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--nt-navy);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      text-decoration: none;
      box-shadow: 0 8px 20px rgba(10, 25, 36, 0.22);
      opacity: 0;
      transform: translate3d(0, 0, 0) scale(0.35);
      pointer-events: none;
      transition:
        transform 260ms cubic-bezier(0.4, 0, 1, 1) var(--arc-close-delay, 0ms),
        opacity 200ms var(--nt-ease) var(--arc-close-delay, 0ms),
        background 180ms var(--nt-ease),
        box-shadow 180ms var(--nt-ease);
    }

    .social-fab-wrap.is-open .arc-btn {
      pointer-events: auto;
      opacity: 1;
      transform: translate3d(
        calc(var(--arc-cos) * var(--arc-radius) * var(--arc-dir)),
        calc(var(--arc-sin) * var(--arc-radius)),
        0
      ) scale(1);
      transition:
        transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--arc-open-delay, 0ms),
        opacity 260ms var(--nt-ease) var(--arc-open-delay, 0ms),
        background 180ms var(--nt-ease),
        box-shadow 180ms var(--nt-ease);
    }

    .arc-btn:hover,
    .arc-btn:focus-visible {
      background: var(--brand-bg);
      border-color: transparent;
      box-shadow: 0 10px 24px rgba(10, 25, 36, 0.28);
      outline: none;
    }

    /* Main Floating Social Trigger (Clean Niletronix Navy) */
    .fab-trigger {
      position: relative;
      z-index: 2;
      width: 38px;
      height: 38px;
      padding: 0;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 50%;
      background: rgba(10, 25, 36, 0.92);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 22px rgba(10, 25, 36, 0.22);
      cursor: pointer;
      transition:
        background-color 200ms var(--nt-ease),
        transform 200ms var(--nt-ease);
    }

    .fab-trigger:hover {
      background: var(--nt-brand-red);
      border-color: transparent;
      transform: scale(1.05);
    }

    .fab-trigger.is-open {
      background: var(--nt-navy);
    }

    .fab-trigger.is-open:hover {
      background: var(--nt-navy-hover);
    }

    .fab-trigger:focus-visible {
      outline: 2px solid var(--nt-focus-ring);
      outline-offset: 3px;
    }

    .fab-icon {
      font-size: 1rem;
      line-height: 1;
    }

    .cycle-icon {
      position: absolute;
      opacity: 0;
      transform: scale(0.45) rotate(-25deg);
      transition:
        opacity 320ms var(--nt-ease),
        transform 360ms var(--nt-ease);
      pointer-events: none;
    }

    .cycle-icon.is-current {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }

    .fab-icon.is-close {
      animation: closeSpinIn 240ms var(--nt-ease) both;
    }

    @keyframes closeSpinIn {
      from {
        opacity: 0;
        transform: rotate(-90deg) scale(0.6);
      }
      to {
        opacity: 1;
        transform: rotate(0deg) scale(1);
      }
    }

    /* Mobile: Anchor in opposite bottom corner (bottom-left in LTR, bottom-right in RTL) so it never overlaps Back-to-Top */
    @media (max-width: 767px) {
      .social-fab-wrap {
        inset-block-end: calc(1.15rem + env(safe-area-inset-bottom, 0px));
        inset-inline-start: 0.85rem;
        inset-inline-end: auto;
        width: 44px;
        height: 44px;
        --arc-radius: 96px;
        --arc-dir: -1;
        transition:
          opacity 200ms var(--nt-ease),
          transform 200ms var(--nt-ease);
      }

      :host-context([dir='rtl']) .social-fab-wrap {
        --arc-dir: 1;
      }

      :host-context(body.nt-scroll-locked) .social-fab-wrap {
        opacity: 0;
        transform: translateY(10px) scale(0.9);
        pointer-events: none;
      }

      .fab-trigger,
      .arc-btn {
        width: 44px;
        height: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .cycle-icon {
        transition: opacity 150ms linear;
        transform: none;
      }
      .arc-btn,
      .social-fab-wrap.is-open .arc-btn {
        transition: opacity 150ms linear;
        transition-delay: 0ms;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialFabComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly langService = inject(LanguageService);

  protected readonly lang = this.langService.lang;
  protected readonly items = SOCIAL_ITEMS;
  protected readonly cycleIcons: readonly NtIconName[] = [
    'share-nodes',
    ...SOCIAL_ITEMS.map((item) => item.icon),
  ];

  protected readonly isOpen = signal(false);
  protected readonly activeIconIndex = signal(0);

  private cycleTimer: ReturnType<typeof setInterval> | null = null;
  private readonly boundScrollClose = () => {
    if (this.isOpen()) {
      this.ngZone.run(() => this.close());
    }
  };

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.boundScrollClose, { passive: true });
      this.cycleTimer = setInterval(() => {
        if (!this.isOpen() && typeof document !== 'undefined' && !document.hidden) {
          this.ngZone.run(() => {
            this.activeIconIndex.update((i) => (i + 1) % this.cycleIcons.length);
          });
        }
      }, 2600);
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('scroll', this.boundScrollClose);
    }
    if (this.cycleTimer !== null) {
      clearInterval(this.cycleTimer);
      this.cycleTimer = null;
    }
  }

  protected toggle(): void {
    this.isOpen.update((open) => !open);
  }

  protected close(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    const target = event.target as Node | null;
    if (target && !this.hostEl.nativeElement.contains(target)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }
}
