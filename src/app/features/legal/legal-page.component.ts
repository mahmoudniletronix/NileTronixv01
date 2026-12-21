import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SmoothScrollService } from '../../core/animation/smooth-scroll.service';
import { COMPANY_EMAIL } from '../../core/contact/company-contact';
import { LanguageService } from '../../core/i18n/language.service';
import { NtIconComponent } from '../../shared/ui/nt-icon.component';
import {
  LEGAL_DOCUMENTS,
  LegalDocType,
  LegalDocumentData,
  LocalizedText,
} from './legal-content.data';

@Component({
  selector: 'app-legal-page',
  imports: [RouterLink, NtIconComponent],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPageComponent implements AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly document = inject(DOCUMENT);
  private readonly ngZone = inject(NgZone);
  private readonly smoothScroll = inject(SmoothScrollService);
  protected readonly langService = inject(LanguageService);
  protected readonly lang = this.langService.lang;

  @ViewChild('pageRoot', { static: true }) private pageRootRef!: ElementRef<HTMLElement>;

  protected readonly companyEmail = COMPANY_EMAIL;

  private readonly routeDoc = toSignal(
    this.route.data.pipe(map((d) => (d['doc'] as LegalDocType) ?? 'privacy')),
    { initialValue: 'privacy' as LegalDocType },
  );

  protected readonly docType = computed<LegalDocType>(() => this.routeDoc());
  protected readonly doc = computed<LegalDocumentData>(() => LEGAL_DOCUMENTS[this.docType()]);
  protected readonly activeClauseId = signal<string>('');
  protected readonly copiedClauseId = signal<string | null>(null);

  private observer: IntersectionObserver | null = null;
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;
  private viewReady = false;

  constructor() {
    effect(() => {
      const firstId = this.doc().clauses[0]?.id ?? '';
      this.activeClauseId.set(firstId);
      this.copiedClauseId.set(null);
    });

    effect(() => {
      this.docType();
      if (this.viewReady && this.isBrowser && !this.langService.isRestoringLanguageSwitchScroll()) {
        this.scrollToHashOrTop();
      }
    });

    effect(() => {
      this.docType();
      this.lang();
      if (this.viewReady && this.isBrowser) {
        queueMicrotask(() => {
          this.setupClauseObserver();
        });
      }
    });
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    if (!this.isBrowser) return;

    this.scrollToHashOrTop();
    this.setupClauseObserver();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;

    if (this.copyResetTimer !== null) {
      clearTimeout(this.copyResetTimer);
      this.copyResetTimer = null;
    }
  }

  protected routePath(path: string): string {
    return this.langService.localizePath(path);
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected scrollToClause(clauseId: string, event: Event): void {
    event.preventDefault();
    this.activeClauseId.set(clauseId);
    if (!this.isBrowser) return;

    this.smoothScroll.scrollToElement(clauseId, { offset: -108 });
    if (typeof window.history?.replaceState === 'function') {
      window.history.replaceState(null, '', `${window.location.pathname}#${clauseId}`);
    }
  }

  protected scrollToAnchor(targetId: string, event: Event): void {
    event.preventDefault();
    if (!this.isBrowser) return;

    this.smoothScroll.scrollToElement(targetId, { offset: -100 });
  }

  protected copyClauseLink(clauseId: string): void {
    if (!this.isBrowser) return;

    const url = `${window.location.origin}${window.location.pathname}#${clauseId}`;
    const finish = (): void => {
      this.copiedClauseId.set(clauseId);
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
      this.copyResetTimer = setTimeout(() => {
        this.copiedClauseId.set(null);
      }, 2000);
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url).then(finish, () => {
        this.fallbackCopy(url);
        finish();
      });
    } else {
      this.fallbackCopy(url);
      finish();
    }
  }

  protected printDocument(): void {
    if (!this.isBrowser) return;
    window.print();
  }

  private scrollToHashOrTop(): void {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && this.doc().clauses.some((clause) => clause.id === hash)) {
      this.activeClauseId.set(hash);
      queueMicrotask(() => {
        this.smoothScroll.scrollToElement(hash, { offset: -108, immediate: true });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  private setupClauseObserver(): void {
    this.observer?.disconnect();
    this.observer = null;

    if (typeof IntersectionObserver === 'undefined') return;

    const root = this.pageRootRef.nativeElement;
    const blocks = root.querySelectorAll<HTMLElement>('.clause-block[data-clause-id]');
    if (!blocks.length) return;

    this.ngZone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

          const topVisible = visible[0];
          const clauseId = topVisible?.target.getAttribute('data-clause-id');
          if (clauseId && clauseId !== this.activeClauseId()) {
            this.ngZone.run(() => this.activeClauseId.set(clauseId));
          }
        },
        {
          rootMargin: '-20% 0px -60% 0px',
          threshold: 0,
        },
      );

      blocks.forEach((block) => this.observer?.observe(block));
    });
  }

  private fallbackCopy(text: string): void {
    const input = this.document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    this.document.body.appendChild(input);
    input.select();
    try {
      this.document.execCommand('copy');
    } finally {
      this.document.body.removeChild(input);
    }
  }
}
