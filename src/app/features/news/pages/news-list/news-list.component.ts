import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollChoreographyService } from '../../../../core/animation/scroll-choreography.service';
import { buildWhatsAppUrl } from '../../../../core/contact/company-contact';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService, SupportedLang } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import {
  formatNewsDate,
  getSortedNewsArticles,
} from '../../data/news-articles.data';
import { NewsArticle } from '../../models/news-article.model';

interface NewsCategoryTab {
  readonly key: string;
  readonly label: string;
  readonly count: number;
}

interface NewsEntryViewModel {
  readonly slug: string;
  readonly route: string;
  readonly indexLabel: string;
  readonly docCode: string;
  readonly isFeatured: boolean;
  readonly category: string;
  readonly publishedAt: string;
  readonly formattedDate: string;
  readonly readingTimeLabel: string;
  readonly title: string;
  readonly excerpt: string;
  readonly previewSrc: string;
  readonly previewAlt: string;
  readonly previewWidth: number;
  readonly previewHeight: number;
}

const ALL_CATEGORY_KEY = 'all';

@Component({
  selector: 'app-news-list',
  imports: [RouterLink, NtIconComponent],
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsListComponent implements OnInit {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  private readonly scrollChoreography = inject(ScrollChoreographyService);

  private readonly sliderTrackRef = viewChild<ElementRef<HTMLOListElement>>('sliderTrack');
  private scrollRafId: number | null = null;
  private programmaticScrollTimer: ReturnType<typeof setTimeout> | null = null;
  private isProgrammaticScroll = false;

  protected readonly lang = this.langService.lang;
  protected readonly dir = this.langService.dir;
  protected readonly isRtl = this.langService.isRtl;

  private readonly allArticles = getSortedNewsArticles();
  protected readonly activeCategory = signal<string>(ALL_CATEGORY_KEY);
  private readonly selectedSlug = signal<string | null>(null);

  protected readonly totalArticlesCount = this.allArticles.length;
  protected readonly totalReadingMinutes = this.allArticles.reduce(
    (sum, article) => sum + article.readingTimeMinutes,
    0,
  );

  protected readonly categories = computed<readonly NewsCategoryTab[]>(() => {
    const currentLang = this.lang();
    const counts = new Map<string, { label: string; count: number }>();

    for (const article of this.allArticles) {
      const key = article.category.en;
      const existing = counts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(key, {
          label: currentLang === 'ar' ? article.category.ar : article.category.en,
          count: 1,
        });
      }
    }

    const tabs: NewsCategoryTab[] = [
      {
        key: ALL_CATEGORY_KEY,
        label: currentLang === 'ar' ? 'الكل' : 'All Guides',
        count: this.allArticles.length,
      },
    ];

    for (const [key, entry] of counts.entries()) {
      tabs.push({ key, label: entry.label, count: entry.count });
    }

    return tabs;
  });

  protected readonly visibleArticles = computed<readonly NewsEntryViewModel[]>(() => {
    const currentLang = this.lang();
    const selectedKey = this.activeCategory();
    const filtered =
      selectedKey === ALL_CATEGORY_KEY
        ? this.allArticles
        : this.allArticles.filter((article) => article.category.en === selectedKey);

    return filtered.map((article, idx) => {
      const indexLabel = this.formatIndex(idx + 1);
      const preview = this.resolveFieldPhoto(article, currentLang);

      return {
        slug: article.slug,
        route: this.langService.localizePath(`/news/${article.slug}`, currentLang),
        indexLabel,
        docCode: currentLang === 'ar' ? `دليل ${indexLabel}` : `DOC-${indexLabel}`,
        isFeatured: selectedKey === ALL_CATEGORY_KEY && idx === 0,
        category: currentLang === 'ar' ? article.category.ar : article.category.en,
        publishedAt: article.publishedAt,
        formattedDate: formatNewsDate(article.publishedAt, currentLang),
        readingTimeLabel: this.formatReadingTime(article.readingTimeMinutes, currentLang),
        title: currentLang === 'ar' ? article.title.ar : article.title.en,
        excerpt: currentLang === 'ar' ? article.excerpt.ar : article.excerpt.en,
        previewSrc: preview.src,
        previewAlt: preview.alt,
        previewWidth: preview.width,
        previewHeight: preview.height,
      };
    });
  });

  protected readonly activeIndex = computed(() => {
    const items = this.visibleArticles();
    if (!items.length) return 0;
    const slug = this.selectedSlug();
    if (!slug) return 0;
    const idx = items.findIndex((item) => item.slug === slug);
    return idx >= 0 ? idx : 0;
  });

  protected readonly activeArticle = computed<NewsEntryViewModel | null>(() => {
    const items = this.visibleArticles();
    if (!items.length) return null;
    return items[this.activeIndex()] ?? items[0];
  });

  protected readonly canNavigateSlides = computed(() => this.visibleArticles().length > 1);

  protected readonly progressScale = computed(() => {
    const total = this.visibleArticles().length;
    if (total <= 0) return 0;
    return (this.activeIndex() + 1) / total;
  });

  protected readonly isFiltered = computed(() => this.activeCategory() !== ALL_CATEGORY_KEY);

  protected readonly totalReadingLabel = computed(() => {
    const currentLang = this.lang();
    return currentLang === 'ar'
      ? `${this.totalReadingMinutes} دقيقة`
      : `${this.totalReadingMinutes} min`;
  });

  protected readonly filterStatusLabel = computed(() => {
    const currentLang = this.lang();
    const shown = this.visibleArticles().length;
    const total = this.totalArticlesCount;

    if (currentLang === 'ar') {
      return shown === total
        ? `${this.formatIndex(total)} أدلة`
        : `${this.formatIndex(shown)} من ${this.formatIndex(total)}`;
    }
    return shown === total
      ? `${this.formatIndex(total)} guides`
      : `${this.formatIndex(shown)} / ${this.formatIndex(total)}`;
  });

  protected readonly whatsappHref = computed(() =>
    buildWhatsAppUrl(
      this.lang() === 'ar'
        ? 'مرحباً نايلترونيكس، أرغب في طلب عرض تجريبي لنظام إدارة الطوابير Q-Control.'
        : 'Hello Niletronix, I would like to request a demo for the Q-Control queue management system.',
    ),
  );

  constructor() {
    let cleanupAnimations: (() => void) | null = null;
    let destroyed = false;

    this.destroyRef.onDestroy(() => {
      destroyed = true;
      cleanupAnimations?.();
      cleanupAnimations = null;
      if (this.scrollRafId !== null && this.isBrowser) {
        cancelAnimationFrame(this.scrollRafId);
        this.scrollRafId = null;
      }
      if (this.programmaticScrollTimer !== null) {
        clearTimeout(this.programmaticScrollTimer);
        this.programmaticScrollTimer = null;
      }
    });

    afterNextRender(() => {
      if (!this.isBrowser || destroyed) return;

      void this.scrollChoreography
        .initNewsListAnimations(this.hostRef.nativeElement, this.isRtl())
        .then((dispose) => {
          if (destroyed) {
            dispose?.();
          } else {
            cleanupAnimations = dispose;
          }
        });
    });
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  protected routePath(path: string): string {
    return this.langService.localizePath(path);
  }

  protected selectCategory(categoryKey: string): void {
    if (this.activeCategory() === categoryKey) return;
    this.activeCategory.set(categoryKey);
    this.selectedSlug.set(null);
    this.scrollSliderToIndex(0, 'auto');
  }

  protected resetFilter(): void {
    this.activeCategory.set(ALL_CATEGORY_KEY);
    this.selectedSlug.set(null);
    this.scrollSliderToIndex(0, 'auto');
  }

  protected selectPreview(slug: string): void {
    if (this.selectedSlug() === slug) return;
    this.selectedSlug.set(slug);
  }

  protected stepSlide(delta: -1 | 1): void {
    const items = this.visibleArticles();
    if (items.length <= 1) return;
    const nextIdx = (this.activeIndex() + delta + items.length) % items.length;
    this.selectedSlug.set(items[nextIdx].slug);
    this.scrollSliderToIndex(nextIdx, 'smooth');
  }

  protected onSliderKeydown(event: KeyboardEvent): void {
    if (!this.canNavigateSlides()) return;
    const isRtl = this.isRtl();
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.stepSlide(isRtl ? -1 : 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.stepSlide(isRtl ? 1 : -1);
    }
  }

  protected onTrackScroll(): void {
    if (!this.isBrowser || this.isProgrammaticScroll) return;
    const track = this.sliderTrackRef()?.nativeElement;
    if (!track || track.scrollWidth <= track.clientWidth + 8) return;

    if (this.scrollRafId !== null) return;
    this.scrollRafId = requestAnimationFrame(() => {
      this.scrollRafId = null;
      this.syncActiveSlideFromTrack(track);
    });
  }

  protected isPreviewActive(slug: string): boolean {
    return this.activeArticle()?.slug === slug;
  }

  protected formatIndex(index: number): string {
    return index < 10 ? `0${index}` : `${index}`;
  }

  protected onRequestDemo(): void {
    this.contactIntent.requestDemo('queue', 'Q-Control');
  }

  private syncActiveSlideFromTrack(track: HTMLOListElement): void {
    const items = this.visibleArticles();
    const slideEls = track.children;
    if (!items.length || slideEls.length !== items.length) return;

    const trackRect = track.getBoundingClientRect();
    const isRtl = this.isRtl();
    const anchorEdge = isRtl ? trackRect.right : trackRect.left;

    let closestIdx = 0;
    let minDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < slideEls.length; i++) {
      const rect = slideEls[i].getBoundingClientRect();
      const slideEdge = isRtl ? rect.right : rect.left;
      const dist = Math.abs(slideEdge - anchorEdge);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }

    const nextSlug = items[closestIdx]?.slug;
    if (nextSlug && this.selectedSlug() !== nextSlug) {
      this.selectedSlug.set(nextSlug);
    }
  }

  private scrollSliderToIndex(index: number, behavior: ScrollBehavior): void {
    if (!this.isBrowser) return;
    const track = this.sliderTrackRef()?.nativeElement;
    if (!track || track.scrollWidth <= track.clientWidth + 8) return;

    const targetSlide = track.children[index] as HTMLElement | undefined;
    if (!targetSlide) return;

    const trackRect = track.getBoundingClientRect();
    const slideRect = targetSlide.getBoundingClientRect();
    const isRtl = this.isRtl();
    const delta = isRtl ? slideRect.right - trackRect.right : slideRect.left - trackRect.left;

    this.isProgrammaticScroll = true;
    if (this.programmaticScrollTimer !== null) {
      clearTimeout(this.programmaticScrollTimer);
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof track.scrollTo === 'function') {
      track.scrollTo({
        left: track.scrollLeft + delta,
        behavior: prefersReduced ? 'auto' : behavior,
      });
    } else {
      track.scrollLeft += delta;
    }

    this.programmaticScrollTimer = setTimeout(() => {
      this.isProgrammaticScroll = false;
      this.programmaticScrollTimer = null;
    }, 420);
  }

  /**
   * Resolves a clean real-world landscape field deployment photo for editorial display
   * instead of social OG banner covers that bake duplicate title text into the image.
   */
  private resolveFieldPhoto(
    article: NewsArticle,
    lang: SupportedLang,
  ): { src: string; alt: string; width: number; height: number } {
    if (article.introImage && article.introImage.width >= article.introImage.height) {
      return {
        src: article.introImage.src,
        alt: lang === 'ar' ? article.introImage.alt.ar : article.introImage.alt.en,
        width: article.introImage.width,
        height: article.introImage.height,
      };
    }

    for (const section of article.sections) {
      const landscape = section.images?.find((img) => img.width >= img.height);
      if (landscape) {
        return {
          src: landscape.src,
          alt: lang === 'ar' ? landscape.alt.ar : landscape.alt.en,
          width: landscape.width,
          height: landscape.height,
        };
      }
    }

    if (article.introImage) {
      return {
        src: article.introImage.src,
        alt: lang === 'ar' ? article.introImage.alt.ar : article.introImage.alt.en,
        width: article.introImage.width,
        height: article.introImage.height,
      };
    }

    return {
      src: lang === 'ar' ? article.cover.ar : article.cover.en,
      alt: lang === 'ar' ? article.cover.alt.ar : article.cover.alt.en,
      width: article.cover.width,
      height: article.cover.height,
    };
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
}
