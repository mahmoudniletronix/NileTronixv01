import { isPlatformBrowser } from '@angular/common';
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
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import {
  INDUSTRIES_CATALOG,
  INDUSTRIES_SECTION_COPY,
} from '../../../industries/data/industries.data';
import { IndustryId, IndustryItem } from '../../../industries/models/industry.model';
import { LocalizedText } from '../../../solutions/models/solution.model';

const AUTO_ADVANCE_MS = 4500;
const LOOP_TRANSITION_MS = 420;
const LOOP_RESET_FALLBACK_MS = 480;

interface IndustryTrackSlide {
  readonly key: string;
  readonly item: IndustryItem;
  readonly realIndex: number;
  readonly isClone: boolean;
}

@Component({
  selector: 'app-industries-serve',
  imports: [RouterLink, NtIconComponent],
  templateUrl: './industries-serve.component.html',
  styleUrl: './industries-serve.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndustriesServeComponent implements AfterViewInit, OnDestroy {
  private readonly langService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('sectionRoot') private sectionRootRef?: ElementRef<HTMLElement>;
  @ViewChild('sectorTabs') private sectorTabsRef?: ElementRef<HTMLElement>;
  @ViewChild('panelsDeck') private panelsDeckRef?: ElementRef<HTMLElement>;

  protected readonly lang = this.langService.lang;
  protected readonly isRtl = this.langService.isRtl;

  protected route(path: string): string {
    return this.langService.localizePath(path);
  }
  protected readonly copy = INDUSTRIES_SECTION_COPY;
  protected readonly industries = INDUSTRIES_CATALOG;
  protected readonly total = INDUSTRIES_CATALOG.length;

  /**
   * Mobile infinite-loop track: [cloneLast, ...realSlides, cloneFirst].
   * Clone slides are hidden on desktop (>= 1024px) via CSS so desktop keeps
   * the exact 5-panel expanding architectural accordion.
   */
  protected readonly trackSlides: readonly IndustryTrackSlide[] =
    INDUSTRIES_CATALOG.length > 1
      ? [
          {
            key: `clone-prev-${INDUSTRIES_CATALOG[INDUSTRIES_CATALOG.length - 1].id}`,
            item: INDUSTRIES_CATALOG[INDUSTRIES_CATALOG.length - 1],
            realIndex: INDUSTRIES_CATALOG.length - 1,
            isClone: true,
          },
          ...INDUSTRIES_CATALOG.map((item, realIndex) => ({
            key: item.id,
            item,
            realIndex,
            isClone: false,
          })),
          {
            key: `clone-next-${INDUSTRIES_CATALOG[0].id}`,
            item: INDUSTRIES_CATALOG[0],
            realIndex: 0,
            isClone: true,
          },
        ]
      : INDUSTRIES_CATALOG.map((item, realIndex) => ({
          key: item.id,
          item,
          realIndex,
          isClone: false,
        }));

  protected readonly selectedId = signal<IndustryId>('healthcare');

  protected readonly activeIndex = computed(() => {
    const idx = this.industries.findIndex((item) => item.id === this.selectedId());
    return idx >= 0 ? idx : 0;
  });

  protected readonly activeIndustry = computed<IndustryItem>(
    () => this.industries[this.activeIndex()] ?? this.industries[0]
  );

  // Mobile infinite-loop track state (real slides live at indices 1..total)
  protected readonly trackIndex = signal<number>(INDUSTRIES_CATALOG.length > 1 ? 1 : 0);
  protected readonly dragOffsetPx = signal<number>(0);
  protected readonly isTrackTransitionDisabled = signal<boolean>(false);
  protected readonly isDraggingTrack = signal<boolean>(false);

  private viewReady = false;
  private destroyed = false;
  private preloadedImages = false;

  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private loopResetTimer: ReturnType<typeof setTimeout> | null = null;
  private restoreTransitionRaf: number | null = null;
  private visibilityObserver: IntersectionObserver | null = null;
  private isInView = false;
  private isPausedByGesture = false;
  private isPausedByDesktopHover = false;

  // Unified touch + mouse swipe gesture state for mobile/tablet (< 1024px)
  private activePointerId: number | null = null;
  private pointerStartX = 0;
  private pointerStartY = 0;
  private pointerStartTime = 0;
  private gestureLock: 'horizontal' | 'vertical' | null = null;
  private suppressNextClick = false;

  private readonly onDocVisibilityChange = (): void => {
    if (document.hidden) {
      this.stopAutoTimer();
    } else {
      this.syncAutoTimer();
    }
  };

  constructor() {
    effect(() => {
      const currentId = this.selectedId();
      if (this.viewReady && this.isBrowser) {
        queueMicrotask(() => {
          this.centerActiveTabOnMobile(currentId);
        });
      }
    });
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    if (!this.isBrowser) return;

    this.setupVisibilityObserver();
    document.addEventListener('visibilitychange', this.onDocVisibilityChange);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stopAutoTimer();
    this.clearLoopResetTimer();
    this.cancelRestoreTransitionRaf();
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = null;

    if (!this.isBrowser) return;
    document.removeEventListener('visibilitychange', this.onDocVisibilityChange);
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected onPanelClick(slide: IndustryTrackSlide): void {
    if (slide.isClone) return;
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    // On mobile/tablet (< 1024px) slides are navigated via swipe, arrows, tabs, or dots
    if (this.isMobileViewport()) return;
    if (slide.item.id !== this.selectedId()) {
      this.selectIndustry(slide.item.id);
    }
  }

  protected selectIndustry(id: IndustryId): void {
    const idx = this.industries.findIndex((item) => item.id === id);
    if (idx < 0) return;
    this.goToRealIndex(idx);
    this.restartAutoTimer();
  }

  protected selectByIndex(index: number): void {
    if (index < 0 || index >= this.total) return;
    this.goToRealIndex(index);
    this.restartAutoTimer();
  }

  protected next(fromAuto = false): void {
    if (this.total <= 1) return;
    this.normalizeClonePositionImmediately();

    const currentIdx = this.activeIndex();
    const nextIdx = (currentIdx + 1) % this.total;
    const target = this.industries[nextIdx];
    if (!target) return;

    this.selectedId.set(target.id);
    this.dragOffsetPx.set(0);

    if (this.shouldUseLoopCloneTransition() && currentIdx === this.total - 1) {
      // Slide seamlessly forward into trailing cloneFirst, then silently reset to real index 1
      this.trackIndex.set(this.total + 1);
      this.scheduleLoopResetFallback();
    } else {
      this.clearLoopResetTimer();
      this.trackIndex.set(this.toTrackIndex(nextIdx));
    }

    if (!fromAuto) {
      this.restartAutoTimer();
    }
  }

  protected prev(): void {
    if (this.total <= 1) return;
    this.normalizeClonePositionImmediately();

    const currentIdx = this.activeIndex();
    const prevIdx = (currentIdx - 1 + this.total) % this.total;
    const target = this.industries[prevIdx];
    if (!target) return;

    this.selectedId.set(target.id);
    this.dragOffsetPx.set(0);

    if (this.shouldUseLoopCloneTransition() && currentIdx === 0) {
      // Slide seamlessly backward into leading cloneLast, then silently reset to real index `total`
      this.trackIndex.set(0);
      this.scheduleLoopResetFallback();
    } else {
      this.clearLoopResetTimer();
      this.trackIndex.set(this.toTrackIndex(prevIdx));
    }

    this.restartAutoTimer();
  }

  protected onDesktopMouseEnter(): void {
    if (!this.isBrowser || this.isMobileViewport()) return;
    this.isPausedByDesktopHover = true;
    this.stopAutoTimer();
  }

  protected onDesktopMouseLeave(): void {
    this.isPausedByDesktopHover = false;
    this.syncAutoTimer();
  }

  protected onDeckPointerDown(event: PointerEvent): void {
    if (!this.isMobileViewport() || this.total <= 1) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;

    // Ensure we always start a drag from a real slide (so both neighbors exist)
    this.normalizeClonePositionImmediately();

    this.activePointerId = event.pointerId;
    this.pointerStartX = event.clientX;
    this.pointerStartY = event.clientY;
    this.pointerStartTime = performance.now();
    this.gestureLock = null;
    this.suppressNextClick = false;
    this.isPausedByGesture = true;
    this.stopAutoTimer();
  }

  protected onDeckPointerMove(event: PointerEvent): void {
    if (this.activePointerId !== event.pointerId) return;

    const dx = event.clientX - this.pointerStartX;
    const dy = event.clientY - this.pointerStartY;

    if (this.gestureLock === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this.gestureLock = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';

      if (this.gestureLock === 'vertical') {
        this.activePointerId = null;
        this.isPausedByGesture = false;
        this.restartAutoTimer();
        return;
      }

      this.isDraggingTrack.set(true);
      this.isTrackTransitionDisabled.set(true);
      this.suppressNextClick = true;

      const deck = this.panelsDeckRef?.nativeElement;
      if (deck && typeof deck.setPointerCapture === 'function') {
        try {
          deck.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable on synthetic events
        }
      }
    }

    if (this.gestureLock !== 'horizontal') return;

    const deckWidth = this.panelsDeckRef?.nativeElement.clientWidth || 360;
    const clampedDx = Math.max(-deckWidth, Math.min(deckWidth, dx));
    this.dragOffsetPx.set(clampedDx);
  }

  protected onDeckPointerUp(event: PointerEvent): void {
    if (this.activePointerId !== event.pointerId) return;

    const wasHorizontal = this.gestureLock === 'horizontal';
    const dx = event.clientX - this.pointerStartX;
    const elapsed = Math.max(1, performance.now() - this.pointerStartTime);

    this.releaseGesturePointer(event.pointerId);
    this.activePointerId = null;
    this.gestureLock = null;
    this.isPausedByGesture = false;
    this.isDraggingTrack.set(false);
    this.isTrackTransitionDisabled.set(false);

    if (!wasHorizontal) {
      this.dragOffsetPx.set(0);
      this.restartAutoTimer();
      return;
    }

    const deckWidth = this.panelsDeckRef?.nativeElement.clientWidth || 360;
    const distanceThreshold = Math.min(72, deckWidth * 0.16);
    const velocity = Math.abs(dx) / elapsed;
    const isFlick = Math.abs(dx) > 26 && velocity > 0.35;

    if (Math.abs(dx) > distanceThreshold || isFlick) {
      const rtl = this.isRtl();
      const swipedToNext = (dx < 0 && !rtl) || (dx > 0 && rtl);
      if (swipedToNext) {
        this.next();
      } else {
        this.prev();
      }
    } else {
      this.dragOffsetPx.set(0);
      this.restartAutoTimer();
    }
  }

  protected onDeckPointerCancel(event: PointerEvent): void {
    if (this.activePointerId !== event.pointerId) return;

    this.releaseGesturePointer(event.pointerId);
    this.activePointerId = null;
    this.gestureLock = null;
    this.isPausedByGesture = false;
    this.isDraggingTrack.set(false);
    this.isTrackTransitionDisabled.set(false);
    this.dragOffsetPx.set(0);
    this.restartAutoTimer();
  }

  protected onDeckTransitionEnd(event: TransitionEvent): void {
    if (event.target !== this.panelsDeckRef?.nativeElement) return;
    if (event.propertyName !== 'transform') return;
    this.normalizeClonePositionSilently();
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    let targetIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      targetIdx = this.isRtl()
        ? (index - 1 + this.total) % this.total
        : (index + 1) % this.total;
    } else if (event.key === 'ArrowLeft') {
      targetIdx = this.isRtl()
        ? (index + 1) % this.total
        : (index - 1 + this.total) % this.total;
    } else if (event.key === 'Home') {
      targetIdx = 0;
    } else if (event.key === 'End') {
      targetIdx = this.total - 1;
    }

    if (targetIdx !== null) {
      event.preventDefault();
      this.selectByIndex(targetIdx);
      document.getElementById(`industry-tab-${this.industries[targetIdx].id}`)?.focus();
    }
  }

  private goToRealIndex(index: number): void {
    const target = this.industries[index];
    if (!target) return;

    this.normalizeClonePositionImmediately();
    this.clearLoopResetTimer();
    this.dragOffsetPx.set(0);
    if (this.selectedId() !== target.id) {
      this.selectedId.set(target.id);
    }
    this.trackIndex.set(this.toTrackIndex(index));
  }

  private toTrackIndex(realIndex: number): number {
    return this.total > 1 ? realIndex + 1 : realIndex;
  }

  private isOnCloneIndex(): boolean {
    if (this.total <= 1) return false;
    const idx = this.trackIndex();
    return idx === 0 || idx === this.total + 1;
  }

  /**
   * Synchronous teleport from a boundary clone to its matching real slide before
   * starting a new step or drag gesture (flushes layout so the next animated step
   * transitions smoothly from the normalized real slide).
   */
  private normalizeClonePositionImmediately(): void {
    if (!this.isOnCloneIndex()) return;

    this.clearLoopResetTimer();
    this.cancelRestoreTransitionRaf();

    const realTrackIdx = this.trackIndex() === 0 ? this.total : 1;
    const deck = this.panelsDeckRef?.nativeElement;

    this.isTrackTransitionDisabled.set(true);
    this.trackIndex.set(realTrackIdx);

    if (deck && this.isBrowser) {
      deck.style.transition = 'none';
      deck.style.setProperty('--track-idx', String(realTrackIdx));
      deck.style.setProperty('--drag-x', '0px');
      void deck.offsetWidth;
      deck.style.transition = '';
    }

    this.isTrackTransitionDisabled.set(false);
  }

  /**
   * Silent post-transition teleport from a boundary clone (0 or total + 1)
   * back to its visually identical real slide (total or 1).
   */
  private normalizeClonePositionSilently(): void {
    if (!this.isOnCloneIndex()) return;

    this.clearLoopResetTimer();
    const realTrackIdx = this.trackIndex() === 0 ? this.total : 1;

    this.isTrackTransitionDisabled.set(true);
    this.trackIndex.set(realTrackIdx);

    if (!this.isBrowser) return;

    this.cancelRestoreTransitionRaf();
    this.restoreTransitionRaf = requestAnimationFrame(() => {
      this.restoreTransitionRaf = requestAnimationFrame(() => {
        this.restoreTransitionRaf = null;
        if (!this.destroyed && !this.isDraggingTrack()) {
          this.isTrackTransitionDisabled.set(false);
        }
      });
    });
  }

  private scheduleLoopResetFallback(): void {
    this.clearLoopResetTimer();
    this.loopResetTimer = setTimeout(() => {
      this.loopResetTimer = null;
      if (!this.destroyed) {
        this.normalizeClonePositionSilently();
      }
    }, LOOP_RESET_FALLBACK_MS);
  }

  private clearLoopResetTimer(): void {
    if (this.loopResetTimer !== null) {
      clearTimeout(this.loopResetTimer);
      this.loopResetTimer = null;
    }
  }

  private cancelRestoreTransitionRaf(): void {
    if (this.restoreTransitionRaf !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.restoreTransitionRaf);
      this.restoreTransitionRaf = null;
    }
  }

  private releaseGesturePointer(pointerId: number): void {
    const deck = this.panelsDeckRef?.nativeElement;
    if (deck && typeof deck.hasPointerCapture === 'function') {
      try {
        if (deck.hasPointerCapture(pointerId)) {
          deck.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore if already released
      }
    }
  }

  private shouldUseLoopCloneTransition(): boolean {
    return (
      this.total > 1 &&
      this.isMobileViewport() &&
      !this.prefersReducedMotion() &&
      LOOP_TRANSITION_MS > 0
    );
  }

  private isMobileViewport(): boolean {
    return this.isBrowser && typeof window !== 'undefined' && window.innerWidth < 1024;
  }

  private preloadIndustryImages(): void {
    if (this.preloadedImages || typeof Image === 'undefined') return;
    this.preloadedImages = true;
    for (const item of this.industries) {
      const img = new Image();
      img.src = item.image.src;
    }
  }

  private setupVisibilityObserver(): void {
    const el = this.sectionRootRef?.nativeElement;
    if (!el || typeof IntersectionObserver === 'undefined') {
      this.isInView = true;
      this.preloadIndustryImages();
      this.syncAutoTimer();
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.visibilityObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          this.isInView = Boolean(entry?.isIntersecting);
          if (this.isInView) {
            this.preloadIndustryImages();
          }
          this.syncAutoTimer();
        },
        { threshold: 0.15 }
      );
      this.visibilityObserver.observe(el);
    });
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  private syncAutoTimer(): void {
    if (
      !this.isBrowser ||
      this.destroyed ||
      !this.isInView ||
      this.isPausedByGesture ||
      this.isPausedByDesktopHover ||
      document.hidden ||
      this.prefersReducedMotion()
    ) {
      this.stopAutoTimer();
      return;
    }

    if (this.autoTimer !== null) return;

    this.ngZone.runOutsideAngular(() => {
      this.autoTimer = setInterval(() => {
        if (
          this.destroyed ||
          document.hidden ||
          this.isPausedByGesture ||
          this.isPausedByDesktopHover ||
          !this.isInView
        ) {
          return;
        }
        this.ngZone.run(() => this.next(true));
      }, AUTO_ADVANCE_MS);
    });
  }

  private restartAutoTimer(): void {
    this.stopAutoTimer();
    this.syncAutoTimer();
  }

  private stopAutoTimer(): void {
    if (this.autoTimer !== null) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  /**
   * Smoothly centers the active tab horizontally inside `.sector-tabs` ONLY.
   */
  private centerActiveTabOnMobile(id: IndustryId): void {
    if (!this.isMobileViewport()) return;
    const container = this.sectorTabsRef?.nativeElement;
    const tabEl = document.getElementById(`industry-tab-${id}`);
    if (!container || !tabEl) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    const delta =
      tabRect.left + tabRect.width / 2 - (containerRect.left + containerRect.width / 2);
    if (Math.abs(delta) < 1) return;

    container.scrollBy({
      left: delta,
      behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }
}
