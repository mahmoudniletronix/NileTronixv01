import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { buildWhatsAppUrl } from '../../core/contact/company-contact';
import { LanguageService } from '../../core/i18n/language.service';
import { NtIconComponent } from '../../shared/ui/nt-icon.component';

@Component({
  selector: 'app-whatsapp-fab',
  imports: [NtIconComponent],
  template: `
    <a
      class="wa-fab"
      [href]="whatsappHref()"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="
        lang() === 'ar'
          ? 'تواصل مع نايلترونيكس عبر واتساب'
          : 'Chat with Niletronix on WhatsApp'
      "
    >
      <app-nt-icon name="whatsapp" [size]="20" />
      <span class="wa-fab-label">{{ lang() === 'ar' ? 'واتساب' : 'WhatsApp' }}</span>
    </a>
  `,
  styles: `
    .wa-fab {
      position: fixed;
      inset-block-end: 1.15rem;
      inset-inline-start: 1.15rem;
      z-index: 155;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 44px;
      padding: 0 1.05rem;
      border: 0;
      border-radius: 999px;
      background-color: #15803d;
      color: #ffffff;
      font-size: 0.875rem;
      font-weight: 700;
      line-height: 1;
      text-decoration: none;
      box-shadow: 0 10px 24px rgba(10, 25, 36, 0.24);
      transition:
        background-color var(--nt-dur-fast) var(--nt-ease),
        transform var(--nt-dur-fast) var(--nt-ease),
        box-shadow var(--nt-dur-fast) var(--nt-ease),
        opacity 200ms var(--nt-ease);
    }

    .wa-fab:hover {
      background-color: #116631;
      transform: translateY(-2px);
      box-shadow: 0 14px 28px rgba(10, 25, 36, 0.3);
    }

    .wa-fab:active {
      transform: translateY(0);
    }

    .wa-fab:focus-visible {
      outline: 2px solid var(--nt-focus-ring);
      outline-offset: 3px;
    }

    @media (max-width: 767px) {
      .wa-fab {
        inset-block-end: calc(1.15rem + env(safe-area-inset-bottom, 0px));
        inset-inline-start: 0.85rem;
        width: 44px;
        height: 44px;
        min-height: 44px;
        padding: 0;
        justify-content: center;
      }

      .wa-fab-label {
        display: none;
      }

      :host-context(body.nt-scroll-locked) .wa-fab {
        opacity: 0;
        transform: translateY(10px) scale(0.92);
        pointer-events: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .wa-fab {
        transition: opacity 150ms linear;
      }

      .wa-fab:hover {
        transform: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFabComponent {
  private readonly langService = inject(LanguageService);
  protected readonly lang = this.langService.lang;

  protected readonly whatsappHref = computed(() =>
    buildWhatsAppUrl(
      this.lang() === 'ar'
        ? 'مرحباً نايلترونيكس، أرغب في الاستفسار عن أنظمتكم وحلولكم.'
        : 'Hello Niletronix, I would like to inquire about your integrated systems and request a demo.'
    )
  );
}
