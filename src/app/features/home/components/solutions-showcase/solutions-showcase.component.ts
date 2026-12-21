import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  QueryList,
  ViewChild,
  ViewChildren,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type GsapType from 'gsap';
import { loadGsap } from '../../../../core/animation/gsap-loader';
import { SmoothScrollService } from '../../../../core/animation/smooth-scroll.service';
import { SOLUTION_SLUG_TO_TOPIC } from '../../../../core/contact/company-contact';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { SOLUTIONS_CATALOG, SOLUTIONS_SECTION_COPY } from '../../../solutions/data/solutions.data';
import {
  LocalizedText,
  SolutionItem,
  SolutionScreenshot,
} from '../../../solutions/models/solution.model';

type WipeDirection = 'up' | 'down' | 'next' | 'prev';

@Component({
  selector: 'app-solutions-showcase',
  imports: [RouterLink, NtIconComponent],
  templateUrl: './solutions-showcase.component.html',
  styleUrl: './solutions-showcase.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolutionsShowcaseComponent implements AfterViewInit, OnDestroy {
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('chaptersContainer') private chaptersContainerRef?: ElementRef<HTMLElement>;
  @ViewChild('activeRail') private activeRailRef?: ElementRef<HTMLElement>;
  @ViewChild('activeSlide') private activeSlideRef?: ElementRef<HTMLElement>;
  @ViewChild('activeImg') private activeImgRef?: ElementRef<HTMLElement>;
  @ViewChild('captionBlock') private captionBlockRef?: ElementRef<HTMLElement>;
  @ViewChildren('chapterEl') private chapterRefs!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('deckPlateEl') private deckPlateRefs!: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('deckTabEl') private deckTabRefs!: QueryList<ElementRef<HTMLElement>>;

  protected readonly lang = this.langService.lang;
  protected readonly isRtl = this.langService.isRtl;

  protected route(path: string): string {
    return this.langService.localizePath(path);
  }

  protected topicFor(slug: SolutionItem['slug']): string {
    return SOLUTION_SLUG_TO_TOPIC[slug] ?? 'queue';
  }

  protected requestDemo(item: SolutionItem, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.contactIntent.requestDemo(this.topicFor(item.slug), this.t(item.productCode));
    this.smoothScroll.scrollToElement('contact', { offset: -76, duration: 1.0 });
  }
  protected readonly copy = SOLUTIONS_SECTION_COPY;
  protected readonly solutions = SOLUTIONS_CATALOG;

  protected readonly deckLabels = {
    prevSolution: { en: 'Previous solution', ar: 'الحل السابق' },
    nextSolution: { en: 'Next solution', ar: 'الحل التالي' },
    selectSolutionPrefix: { en: 'View', ar: 'عرض' },
    screenSwitcher: { en: 'Solution screens', ar: 'شاشات النظام' },
  } as const;

  protected readonly activeIndex = signal<number>(0);
  protected readonly activeShotIndex = signal<number>(0);
  protected readonly outgoingShot = signal<SolutionScreenshot | null>(null);

  // Mobile/Tablet 3-Item Center-Focus Depth Stage interaction state
  protected readonly deckDragX = signal<number>(0);
  protected readonly isDeckDragging = signal<boolean>(false);

  protected readonly activeSolution = computed<SolutionItem>(
    () => this.solutions[this.activeIndex()] ?? this.solutions[0],
  );

  protected readonly activeShot = computed<SolutionScreenshot>(() => {
    const shots = this.activeSolution().screenshots;
    return shots[this.activeShotIndex()] ?? shots[0];
  });

  protected readonly dragProgress = computed<number>(() =>
    Math.min(1, Math.abs(this.deckDragX()) / 130),
  );

  private resizeObserver: ResizeObserver | null = null;
  private wipeTimeline: ReturnType<typeof GsapType.timeline> | null = null;
  private railTween: ReturnType<typeof GsapType.to> | null = null;
  private gsapRef: typeof GsapType | null = null;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private deckTouchStartX: number | null = null;
  private deckTouchStartY: number | null = null;
  private deckSwipeLock: 'horizontal' | 'vertical' | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.preloadSolutionScreens(this.activeSolution());
    this.syncRail(true);
    this.setupResizeObserver();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.wipeTimeline?.kill();
    this.wipeTimeline = null;
    this.railTween?.kill();
    this.railTween = null;
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected deckSignedOffset(idx: number): number {
    const total = this.solutions.length;
    if (total === 0) return 0;
    const raw = (idx - this.activeIndex() + total) % total;
    if (raw === 0) return 0;
    if (raw === 1) return 1;
    if (raw === total - 1) return -1;
    return raw <= Math.floor(total / 2) ? 2 : -2;
  }

  protected deckPlateTransform(idx: number): string | null {
    const dragX = this.deckDragX();
    if (!this.isDeckDragging() && dragX === 0) return null;

    const offset = this.deckSignedOffset(idx);
    const progress = this.dragProgress();
    const rtl = this.isRtl();
    const dir = rtl ? -1 : 1;

    if (offset === 0) {
      const tx = dragX * 0.72;
      const scale = 1 - progress * 0.04;
      return `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(3)})`;
    }

    const draggingTowardNext = (dragX < 0 && !rtl) || (dragX > 0 && rtl);
    if (offset === 1 && draggingTowardNext && progress > 0) {
      const factor = (1 - progress * 0.35).toFixed(3);
      const y = (6 - progress * 4).toFixed(1);
      const scale = (0.86 + progress * 0.06).toFixed(3);
      return `translate3d(calc(var(--deck-side-x) * ${dir} * ${factor}), ${y}px, 0) scale(${scale})`;
    }

    const draggingTowardPrev = (dragX > 0 && !rtl) || (dragX < 0 && rtl);
    if (offset === -1 && draggingTowardPrev && progress > 0) {
      const factor = (1 - progress * 0.35).toFixed(3);
      const y = (6 - progress * 4).toFixed(1);
      const scale = (0.86 + progress * 0.06).toFixed(3);
      return `translate3d(calc(var(--deck-side-x) * ${-dir} * ${factor}), ${y}px, 0) scale(${scale})`;
    }

    return null;
  }

  protected screenTitle(caption: LocalizedText): string {
    const full = this.t(caption);
    const sep = full.indexOf(' — ');
    return sep > 0 ? full.slice(0, sep) : full;
  }

  protected screenDesc(caption: LocalizedText): string {
    const full = this.t(caption);
    const sep = full.indexOf(' — ');
    return sep > 0 ? full.slice(sep + 3) : '';
  }

  protected onChapterKeydown(index: number, event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.selectIndex(index);
    }
  }

  protected selectIndex(index: number): void {
    if (index < 0 || index >= this.solutions.length || index === this.activeIndex()) return;
    const prevIdx = this.activeIndex();
    const direction: WipeDirection = index > prevIdx ? 'up' : 'down';

    this.transitionTo(index, 0, direction);
    this.scrollActiveDeckTabIntoView(index);
  }

  protected nextSolution(): void {
    const total = this.solutions.length;
    if (total <= 1) return;
    const nextIdx = (this.activeIndex() + 1) % total;

    this.transitionTo(nextIdx, 0, 'up');
    this.scrollActiveDeckTabIntoView(nextIdx);
  }

  protected prevSolution(): void {
    const total = this.solutions.length;
    if (total <= 1) return;
    const prevIdx = (this.activeIndex() - 1 + total) % total;

    this.transitionTo(prevIdx, 0, 'down');
    this.scrollActiveDeckTabIntoView(prevIdx);
  }

  protected onPeekingPlateClick(idx: number): void {
    const offset = this.deckSignedOffset(idx);
    if (offset === 1) {
      this.nextSolution();
    } else if (offset === -1) {
      this.prevSolution();
    }
  }

  protected selectShot(shotIdx: number): void {
    const total = this.activeSolution().screenshots.length;
    if (shotIdx < 0 || shotIdx >= total || shotIdx === this.activeShotIndex()) return;
    const direction: WipeDirection = shotIdx > this.activeShotIndex() ? 'next' : 'prev';
    this.transitionTo(this.activeIndex(), shotIdx, direction);
  }

  protected nextShot(): void {
    const total = this.activeSolution().screenshots.length;
    if (total <= 1) return;
    const nextIdx = (this.activeShotIndex() + 1) % total;
    this.transitionTo(this.activeIndex(), nextIdx, 'next');
  }

  protected prevShot(): void {
    const total = this.activeSolution().screenshots.length;
    if (total <= 1) return;
    const prevIdx = (this.activeShotIndex() - 1 + total) % total;
    this.transitionTo(this.activeIndex(), prevIdx, 'prev');
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.isMobileViewport()) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        this.isRtl() ? this.prevSolution() : this.nextSolution();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        this.isRtl() ? this.nextSolution() : this.prevSolution();
      }
      return;
    }

    if (this.activeSolution().screenshots.length <= 1) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.isRtl() ? this.prevShot() : this.nextShot();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.isRtl() ? this.nextShot() : this.prevShot();
    }
  }

  protected onDeckTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a')) return;

    this.deckTouchStartX = event.touches[0].clientX;
    this.deckTouchStartY = event.touches[0].clientY;
    this.deckSwipeLock = null;
    this.isDeckDragging.set(false);
    this.deckDragX.set(0);
  }

  protected onDeckTouchMove(event: TouchEvent): void {
    if (
      this.deckTouchStartX === null ||
      this.deckTouchStartY === null ||
      event.touches.length !== 1
    ) {
      return;
    }

    const dx = event.touches[0].clientX - this.deckTouchStartX;
    const dy = event.touches[0].clientY - this.deckTouchStartY;

    if (this.deckSwipeLock === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this.deckSwipeLock = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
    }

    if (this.deckSwipeLock !== 'horizontal') return;

    if (event.cancelable) {
      event.preventDefault();
    }

    this.isDeckDragging.set(true);
    const clamped = Math.max(-170, Math.min(170, dx));
    this.deckDragX.set(clamped);
  }

  protected onDeckTouchEnd(event: TouchEvent): void {
    if (this.deckTouchStartX === null || this.deckTouchStartY === null) {
      this.resetDeckDrag();
      return;
    }

    const wasHorizontal = this.deckSwipeLock === 'horizontal';
    const touch = event.changedTouches[0];
    const dx = touch ? touch.clientX - this.deckTouchStartX : this.deckDragX();

    this.resetDeckDrag();

    if (!wasHorizontal || Math.abs(dx) < 46) return;

    const rtl = this.isRtl();
    if ((dx < 0 && !rtl) || (dx > 0 && rtl)) {
      this.nextSolution();
    } else {
      this.prevSolution();
    }
  }

  protected onDeckTouchCancel(): void {
    this.resetDeckDrag();
  }

  protected onTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (
      this.touchStartX === null ||
      this.touchStartY === null ||
      event.changedTouches.length !== 1
    ) {
      return;
    }
    const deltaX = event.changedTouches[0].clientX - this.touchStartX;
    const deltaY = event.changedTouches[0].clientY - this.touchStartY;
    this.touchStartX = null;
    this.touchStartY = null;

    if (Math.abs(deltaX) < 38 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    const rtl = this.isRtl();
    if ((deltaX < 0 && !rtl) || (deltaX > 0 && rtl)) {
      this.nextShot();
    } else {
      this.prevShot();
    }
  }

  private resetDeckDrag(): void {
    this.deckTouchStartX = null;
    this.deckTouchStartY = null;
    this.deckSwipeLock = null;
    this.isDeckDragging.set(false);
    this.deckDragX.set(0);
  }

  private scrollActiveDeckTabIntoView(index: number): void {
    if (!this.isBrowser || !this.isMobileViewport()) return;
    queueMicrotask(() => {
      if (this.destroyed) return;
      const tabEl = this.deckTabRefs?.get(index)?.nativeElement;
      tabEl?.scrollIntoView?.({
        behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    });
  }

  private isMobileViewport(): boolean {
    return this.isBrowser && typeof window !== 'undefined' && window.innerWidth < 1024;
  }

  private transitionTo(solutionIdx: number, shotIdx: number, direction: WipeDirection): void {
    const outgoing = this.activeShot();
    const solutionChanged = solutionIdx !== this.activeIndex();
    const mobile = this.isMobileViewport();

    this.outgoingShot.set(mobile && solutionChanged ? null : outgoing);
    this.activeIndex.set(solutionIdx);
    this.activeShotIndex.set(shotIdx);

    if (solutionChanged) {
      this.preloadSolutionScreens(this.solutions[solutionIdx]);
      queueMicrotask(() => this.syncRail(false));
    }

    if (this.isBrowser && (!mobile || !solutionChanged)) {
      queueMicrotask(() => void this.playCurtainWipe(direction));
    }
  }

  private setupResizeObserver(): void {
    this.ngZone.runOutsideAngular(() => {
      if (typeof ResizeObserver !== 'undefined' && this.chaptersContainerRef) {
        this.resizeObserver = new ResizeObserver(() => {
          this.syncRail(false);
        });
        this.resizeObserver.observe(this.chaptersContainerRef.nativeElement);
      }
    });
  }

  private syncRail(immediate: boolean): void {
    const rail = this.activeRailRef?.nativeElement;
    const activeEl = this.chapterRefs?.get(this.activeIndex())?.nativeElement;
    if (!rail || !activeEl) return;

    const targetY = activeEl.offsetTop;
    const targetH = activeEl.offsetHeight;

    if (immediate || this.prefersReducedMotion()) {
      rail.style.transform = `translateY(${targetY}px)`;
      rail.style.height = `${targetH}px`;
      return;
    }

    const runTween = (gsap: typeof GsapType) => {
      if (this.destroyed) return;
      this.railTween?.kill();
      this.railTween = gsap.to(rail, {
        y: targetY,
        height: targetH,
        duration: 0.52,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    };

    if (this.gsapRef) {
      runTween(this.gsapRef);
    } else {
      void loadGsap()
        .then((gsap) => {
          this.gsapRef = gsap;
          runTween(gsap);
        })
        .catch(() => {
          // Ignore aborted dynamic import on teardown
        });
    }
  }

  private async playCurtainWipe(direction: WipeDirection): Promise<void> {
    if (this.prefersReducedMotion()) {
      this.outgoingShot.set(null);
      return;
    }

    const isMobile = this.isMobileViewport();
    const activePlateEl = this.deckPlateRefs?.get(this.activeIndex())?.nativeElement;
    const slideEl = isMobile
      ? activePlateEl?.querySelector<HTMLElement>('[data-mobile-active-slide="true"]')
      : this.activeSlideRef?.nativeElement;
    const imgEl = isMobile
      ? activePlateEl?.querySelector<HTMLElement>('[data-mobile-active-img="true"]')
      : this.activeImgRef?.nativeElement;
    const captionEl = isMobile
      ? activePlateEl?.querySelector<HTMLElement>('.deck-screen-title')
      : this.captionBlockRef?.nativeElement;
    if (!slideEl || !imgEl) {
      this.outgoingShot.set(null);
      return;
    }

    let gsap = this.gsapRef;
    if (!gsap) {
      try {
        gsap = await loadGsap();
      } catch {
        return;
      }
    }
    if (this.destroyed) return;
    this.gsapRef = gsap;

    this.wipeTimeline?.kill();

    const rtl = this.isRtl();
    let fromClip = 'inset(100% 0% 0% 0%)';
    let fromX = 0;
    let fromY = 18;
    let fromScale = 1.055;

    if (direction === 'down') {
      fromClip = 'inset(0% 0% 100% 0%)';
      fromY = -18;
    } else if (direction === 'next') {
      fromClip = rtl ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
      fromX = rtl ? -26 : 26;
      fromY = 0;
      fromScale = 1.04;
    } else if (direction === 'prev') {
      fromClip = rtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
      fromX = rtl ? 26 : -26;
      fromY = 0;
      fromScale = 1.04;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (!this.destroyed) {
          this.outgoingShot.set(null);
        }
      },
    });
    this.wipeTimeline = tl;

    tl.fromTo(
      slideEl,
      { clipPath: fromClip },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.68,
        ease: 'expo.out',
        clearProps: 'clipPath',
      },
      0,
    );

    tl.fromTo(
      imgEl,
      { scale: fromScale, x: fromX, y: fromY },
      {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.72,
        ease: 'expo.out',
        clearProps: 'transform',
      },
      0,
    );

    if (captionEl) {
      tl.fromTo(
        captionEl,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.44,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.06,
      );
    }
  }

  private preloadSolutionScreens(solution: SolutionItem): void {
    if (typeof Image === 'undefined') return;
    for (const shot of solution.screenshots) {
      const img = new Image();
      img.src = shot.src;
    }
  }

  private prefersReducedMotion(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
