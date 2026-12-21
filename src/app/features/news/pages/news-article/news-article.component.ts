import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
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
import { ScrollChoreographyService } from '../../../../core/animation/scroll-choreography.service';
import { SmoothScrollService } from '../../../../core/animation/smooth-scroll.service';
import { buildWhatsAppUrl } from '../../../../core/contact/company-contact';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService, SupportedLang } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { NotFoundComponent } from '../../../not-found/not-found.component';
import { LocalizedText } from '../../../solutions/models/solution.model';
import {
  ArticleTocItem,
  NewsArticleTocComponent,
} from '../../components/news-article-toc/news-article-toc.component';
import { NewsImageLightboxComponent } from '../../components/news-image-lightbox/news-image-lightbox.component';
import {
  NEWS_ARTICLES,
  findNewsArticleBySlug,
  formatNewsDate,
} from '../../data/news-articles.data';
import { NewsImage } from '../../models/news-article.model';

const SITE_ORIGIN = 'https://www.niletronix.com';
const ARTICLE_SCHEMA_SELECTOR = 'script[data-nt-schema="article"]';

@Component({
  selector: 'app-news-article',
  imports: [
    RouterLink,
    NtIconComponent,
    NotFoundComponent,
    NewsArticleTocComponent,
    NewsImageLightboxComponent,
  ],
  templateUrl: './news-article.component.html',
  styleUrl: './news-article.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsArticleComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  private readonly scrollChoreography = inject(ScrollChoreographyService);
  private readonly smoothScroll = inject(SmoothScrollService);

  @ViewChild('readingProgressFill')
  private readingProgressFillRef?: ElementRef<HTMLElement>;

  protected readonly lang = this.langService.lang;
  protected readonly dir = this.langService.dir;
  protected readonly isRtl = this.langService.isRtl;

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('slug') ?? '' },
  );

  protected readonly article = computed(() => findNewsArticleBySlug(this.slug()));
  protected readonly activeSectionId = signal<string>('');
  protected readonly mobileTocOpen = signal<boolean>(false);
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly linkCopied = signal<boolean>(false);

  protected readonly articleIndex = computed(() => {
    const current = this.article();
    if (!current) return -1;
    return NEWS_ARTICLES.findIndex((item) => item.slug === current.slug);
  });

  protected readonly prevArticle = computed(() => {
    const idx = this.articleIndex();
    if (idx < 0) return null;
    return NEWS_ARTICLES[(idx - 1 + NEWS_ARTICLES.length) % NEWS_ARTICLES.length];
  });

  protected readonly nextArticle = computed(() => {
    const idx = this.articleIndex();
    if (idx < 0) return null;
    return NEWS_ARTICLES[(idx + 1) % NEWS_ARTICLES.length];
  });

  protected readonly coverSrc = computed(() => {
    const current = this.article();
    if (!current) return '';
    return this.lang() === 'ar' ? current.cover.ar : current.cover.en;
  });

  protected readonly readingTimeLabel = computed(() => {
    const current = this.article();
    if (!current) return '';
    return this.formatReadingTime(current.readingTimeMinutes, this.lang());
  });

  protected readonly tocItems = computed<readonly ArticleTocItem[]>(() => {
    const current = this.article();
    if (!current) return [];
    const currentLang = this.lang();
    return current.sections.map((section, idx) => {
      const rawHeading = currentLang === 'ar' ? section.heading.ar : section.heading.en;
      return {
        id: section.id,
        indexLabel: this.formatIndex(idx + 1),
        heading: rawHeading.replace(/^\d+[.)\-–]\s*/, ''),
      };
    });
  });

  protected readonly activeTocHeading = computed(() => {
    const items = this.tocItems();
    if (!items.length) return '';
    const activeId = this.activeSectionId();
    return items.find((item) => item.id === activeId)?.heading ?? items[0].heading;
  });

  protected readonly galleryImages = computed<readonly NewsImage[]>(() => {
    const current = this.article();
    if (!current) return [];
    const images: NewsImage[] = [];
    if (current.introImage) {
      images.push(current.introImage);
    }
    for (const section of current.sections) {
      if (section.images?.length) {
        images.push(...section.images);
      }
    }
    return images;
  });

  protected readonly activeLightboxImage = computed<NewsImage | null>(() => {
    const idx = this.lightboxIndex();
    if (idx === null) return null;
    return this.galleryImages()[idx] ?? null;
  });

  protected readonly whatsappHref = computed(() => {
    const current = this.article();
    if (!current) return buildWhatsAppUrl();
    return buildWhatsAppUrl(this.t(current.whatsappMessage));
  });

  private cleanupAnimations: (() => void) | null = null;
  private sectionObserver: IntersectionObserver | null = null;
  private scrollRafId: number | null = null;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  private readonly onPassiveScroll = () => {
    if (this.scrollRafId !== null) return;
    this.scrollRafId = requestAnimationFrame(() => {
      this.scrollRafId = null;
      this.updateReadingProgress();
    });
  };

  constructor() {
    if (this.isBrowser) {
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.onPassiveScroll, { passive: true });
        window.addEventListener('resize', this.onPassiveScroll, { passive: true });
      });
    }

    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.teardownBrowserEffects();
      if (this.isBrowser) {
        window.removeEventListener('scroll', this.onPassiveScroll);
        window.removeEventListener('resize', this.onPassiveScroll);
        if (this.scrollRafId !== null) {
          cancelAnimationFrame(this.scrollRafId);
          this.scrollRafId = null;
        }
        this.document.body?.classList.remove('nt-scroll-locked');
      }
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
        this.copyTimer = null;
      }
    });

    effect(() => {
      if (!this.isBrowser) return;
      const isOpen = this.lightboxIndex() !== null;
      this.document.body?.classList.toggle('nt-scroll-locked', isOpen);
    });

    effect((onCleanup) => {
      const current = this.article();
      const rtl = this.isRtl();

      this.mobileTocOpen.set(false);
      this.lightboxIndex.set(null);
      this.linkCopied.set(false);
      this.activeSectionId.set(current?.sections[0]?.id ?? '');

      if (!this.isBrowser) return;

      if (!this.langService.isRestoringLanguageSwitchScroll()) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      this.teardownBrowserEffects();

      if (!current) return;

      const rafId = requestAnimationFrame(() => {
        if (this.destroyed) return;
        this.updateReadingProgress();
        this.observeSections();
        void this.scrollChoreography
          .initNewsArticleAnimations(this.hostRef.nativeElement, rtl)
          .then((dispose) => {
            if (this.destroyed) {
              dispose?.();
            } else {
              this.cleanupAnimations = dispose;
            }
          });
      });

      onCleanup(() => {
        cancelAnimationFrame(rafId);
      });
    });

    effect(() => {
      const current = this.article();
      const currentLang = this.lang();

      if (!current) {
        this.removeArticleSchema();
        return;
      }

      const coverPath = currentLang === 'ar' ? current.cover.ar : current.cover.en;
      const ogImageUrl = `${SITE_ORIGIN}/${coverPath}`;
      const canonicalUrl = `${SITE_ORIGIN}${this.langService.localizePath(
        `/news/${current.slug}`,
        currentLang,
      )}`;

      this.langService.setPageMeta(
        this.t(current.seoTitle),
        this.t(current.seoDescription),
        {
          ogType: 'article',
          ogImage: ogImageUrl,
        },
      );

      this.upsertArticleSchema({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: this.t(current.title),
        description: this.t(current.seoDescription),
        image: ogImageUrl,
        inLanguage: currentLang,
        datePublished: current.publishedAt,
        dateModified: current.publishedAt,
        author: {
          '@type': 'Organization',
          name: 'Niletronix For Advanced Solutions',
          url: `${SITE_ORIGIN}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Niletronix For Advanced Solutions',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_ORIGIN}/images/niletronix-icon.png`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      });
    });
  }

  ngOnDestroy(): void {
    this.removeArticleSchema();
  }

  protected routePath(path: string): string {
    return this.langService.localizePath(path);
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected formatDate(isoDate: string): string {
    return formatNewsDate(isoDate, this.lang());
  }

  protected formatIndex(index: number): string {
    return index < 10 ? `0${index}` : `${index}`;
  }

  protected hasLeadingNumber(text: LocalizedText): boolean {
    const heading = this.t(text).trim();
    return /^\d+[.)\-–]\s/.test(heading);
  }

  protected toggleMobileToc(): void {
    this.mobileTocOpen.update((open) => !open);
  }

  protected jumpToSection(sectionId: string): void {
    const wasMobileOpen = this.mobileTocOpen();
    this.activeSectionId.set(sectionId);
    this.mobileTocOpen.set(false);

    if (wasMobileOpen && this.isBrowser) {
      setTimeout(() => {
        if (!this.destroyed) {
          this.smoothScroll.scrollToElement(sectionId, { offset: -120 });
        }
      }, 290);
      return;
    }

    this.smoothScroll.scrollToElement(sectionId, { offset: -120 });
  }

  protected openLightboxBySrc(src: string): void {
    const idx = this.galleryImages().findIndex((img) => img.src === src);
    if (idx >= 0) {
      this.lightboxIndex.set(idx);
    }
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  protected nextLightboxImage(): void {
    const total = this.galleryImages().length;
    const current = this.lightboxIndex();
    if (current === null || total <= 1) return;
    this.lightboxIndex.set((current + 1) % total);
  }

  protected prevLightboxImage(): void {
    const total = this.galleryImages().length;
    const current = this.lightboxIndex();
    if (current === null || total <= 1) return;
    this.lightboxIndex.set((current - 1 + total) % total);
  }

  protected copyArticleLink(): void {
    if (!this.isBrowser) return;
    const url = window.location.href;
    const markCopied = () => {
      this.linkCopied.set(true);
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => {
        this.linkCopied.set(false);
        this.copyTimer = null;
      }, 2200);
    };
    const tryFallback = () => {
      if (this.fallbackCopy(url)) {
        markCopied();
      }
    };

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url).then(markCopied, tryFallback);
    } else {
      tryFallback();
    }
  }

  private fallbackCopy(text: string): boolean {
    const input = this.document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    this.document.body.appendChild(input);
    input.select();
    try {
      return this.document.execCommand('copy');
    } catch {
      return false;
    } finally {
      this.document.body.removeChild(input);
    }
  }

  protected onRequestDemo(): void {
    this.contactIntent.requestDemo('queue', 'Q-Control');
  }

  private formatReadingTime(minutes: number, lang: SupportedLang): string {
    if (lang === 'en') {
      return `${minutes} min read`;
    }
    if (minutes === 1) return 'دقيقة واحدة للقراءة';
    if (minutes === 2) return 'دقيقتان للقراءة';
    if (minutes >= 3 && minutes <= 10) return `${minutes} دقائق قراءة`;
    return `${minutes} دقيقة قراءة`;
  }

  private updateReadingProgress(): void {
    const fillEl = this.readingProgressFillRef?.nativeElement;
    if (!fillEl || !this.isBrowser) return;

    const bodyBand = this.hostRef.nativeElement.querySelector<HTMLElement>('.article-body-band');
    if (!bodyBand) {
      fillEl.style.transform = 'scaleX(0)';
      return;
    }

    const rect = bodyBand.getBoundingClientRect();
    const totalScrollable = Math.max(1, bodyBand.offsetHeight - window.innerHeight * 0.65);
    const scrolled = Math.min(Math.max(-rect.top + 110, 0), totalScrollable);
    const ratio = Math.min(1, Math.max(0, scrolled / totalScrollable));
    fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  private observeSections(): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    const sections = this.hostRef.nativeElement.querySelectorAll<HTMLElement>('section.article-section');
    if (!sections.length) return;

    this.ngZone.runOutsideAngular(() => {
      this.sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          const topSection = visible[0]?.target?.getAttribute('data-section-id');
          if (topSection && topSection !== this.activeSectionId()) {
            this.ngZone.run(() => this.activeSectionId.set(topSection));
          }
        },
        {
          rootMargin: '-18% 0px -62% 0px',
          threshold: 0,
        },
      );

      sections.forEach((sec) => this.sectionObserver?.observe(sec));
    });
  }

  private teardownBrowserEffects(): void {
    this.cleanupAnimations?.();
    this.cleanupAnimations = null;
    this.sectionObserver?.disconnect();
    this.sectionObserver = null;
  }

  private upsertArticleSchema(schema: Record<string, unknown>): void {
    const head = this.document.head;
    if (!head) return;

    let script = head.querySelector(ARTICLE_SCHEMA_SELECTOR) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-nt-schema', 'article');
      head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }

  private removeArticleSchema(): void {
    const head = this.document.head;
    if (!head) return;
    head.querySelector(ARTICLE_SCHEMA_SELECTOR)?.remove();
  }
}
