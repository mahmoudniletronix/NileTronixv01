import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { HOME_FAQ_COPY, HOME_FAQ_ITEMS, HomeFaqLocalized } from './home-faq.data';

const FAQ_SCHEMA_ATTR = 'home-faq';

@Component({
  selector: 'app-home-faq',
  imports: [RouterLink, NtIconComponent],
  templateUrl: './home-faq.component.html',
  styleUrl: './home-faq.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeFaqComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  protected readonly langService = inject(LanguageService);
  protected readonly lang = this.langService.lang;

  protected readonly copy = HOME_FAQ_COPY;
  protected readonly items = HOME_FAQ_ITEMS;

  constructor() {
    effect(() => {
      this.syncFaqSchema(this.lang());
    });
  }

  ngOnDestroy(): void {
    this.removeFaqSchema();
  }

  protected t(text: HomeFaqLocalized): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected routePath(path: string): string {
    return this.langService.localizePath(path);
  }

  private syncFaqSchema(currentLang: 'en' | 'ar'): void {
    const head = this.document.head;
    if (!head) return;

    let script = head.querySelector<HTMLScriptElement>(
      `script[type="application/ld+json"][data-nt-schema="${FAQ_SCHEMA_ATTR}"]`,
    );
    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-nt-schema', FAQ_SCHEMA_ATTR);
      head.appendChild(script);
    }

    const payload = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: currentLang,
      mainEntity: this.items.map((item) => ({
        '@type': 'Question',
        name: currentLang === 'ar' ? item.question.ar : item.question.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: currentLang === 'ar' ? item.answer.ar : item.answer.en,
        },
      })),
    };

    script.textContent = JSON.stringify(payload);
  }

  private removeFaqSchema(): void {
    const existing = this.document.head?.querySelector(
      `script[type="application/ld+json"][data-nt-schema="${FAQ_SCHEMA_ATTR}"]`,
    );
    existing?.remove();
  }
}
