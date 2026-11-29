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
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { loadGsap, loadGsapWithScrollTrigger } from '../../../../core/animation/gsap-loader';
import { SmoothScrollService } from '../../../../core/animation/smooth-scroll.service';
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
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('sectionRoot', { static: true }) private sectionRootRef!: ElementRef<HTMLElement>;
  @ViewChild('scrollTrack') private scrollTrackRef?: ElementRef<HTMLElement>;
  @ViewChild('chaptersContainer') private chaptersContainerRef?: ElementRef<HTMLElement>;
  @ViewChild('activeRail') private activeRailRef?: ElementRef<HTMLElement>;
  @ViewChild('visualFrame') private visualFrameRef?: ElementRef<HTMLElement>;
  @ViewChild('activeSlide') private activeSlideRef?: ElementRef<HTMLElement>;
  @ViewChild('activeImg') private activeImgRef?: ElementRef<HTMLElement>;
  @ViewChild('captionBlock') private captionBlockRef?: ElementRef<HTMLElement>;
  @ViewChildren('chapterEl') private chapterRefs!: QueryList<ElementRef<HTMLElement>>;

  protected readonly lang = this.langService.lang;
  protected readonly isRtl = this.langService.isRtl;

  protected route(path: string): string {
    return this.langService.localizePath(path);
  }
  protected readonly copy = SOLUTIONS_SECTION_COPY;
  protected readonly solutions = SOLUTIONS_CATALOG;

  protected readonly activeIndex = signal<number>(0);
  protected readonly activeShotIndex = signal<number>(0);
  protected readonly outgoingShot = signal<SolutionScreenshot | null>(null);

  protected readonly activeSolution = computed<SolutionItem>(
    () => this.solutions[this.activeIndex()] ?? this.solutions[0],
  );

  protected readonly activeShot = computed<SolutionScreenshot>(() => {
    const shots = this.activeSolution().screenshots;
    return shots[this.activeShotIndex()] ?? shots[0];
  });

  private resizeObserver: ResizeObserver | null = null;
  private entranceTrigger: ScrollTriggerType | null = null;
  private stepTrigger: ScrollTriggerType | null = null;
  private wipeTimeline: ReturnType<typeof GsapType.timeline> | null = null;
  private railTween: ReturnType<typeof GsapType.to> | null = null;
  private gsapRef: typeof GsapType | null = null;
  private lastScrollStep = 0;
  private scrollSyncLockTimer: ReturnType<typeof setTimeout> | null = null;
  private isProgrammaticScroll = false;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.preloadSolutionScreens(this.activeSolution());
    this.syncRail(true);
    this.setupResizeObserver();
    this.setupScrollChoreography();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.scrollSyncLockTimer !== null) {
      clearTimeout(this.scrollSyncLockTimer);
      this.scrollSyncLockTimer = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.entranceTrigger?.kill();
    this.entranceTrigger = null;
    this.stepTrigger?.kill();
    this.stepTrigger = null;
    this.wipeTimeline?.kill();
    this.wipeTimeline = null;
    this.railTween?.kill();
    this.railTween = null;
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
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

  protected selectIndex(index: number): void {
    if (index < 0 || index >= this.solutions.length || index === this.activeIndex()) return;
    const direction: WipeDirection = index > this.activeIndex() ? 'up' : 'down';
    this.lastScrollStep = index;
    this.transitionTo(index, 0, direction);

    if (
      this.isBrowser &&
      this.stepTrigger &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      window.innerHeight > 640
    ) {
      const { start, end } = this.stepTrigger;
      const span = end - start;
      if (span > 0) {
        const targetProgress = (index + 0.5) / this.solutions.length;
        const targetY = Math.round(start + targetProgress * span);
        this.isProgrammaticScroll = true;
        if (this.scrollSyncLockTimer !== null) {
          clearTimeout(this.scrollSyncLockTimer);
        }
        this.smoothScroll.scrollTo(targetY, { duration: 0.55 });
        this.scrollSyncLockTimer = setTimeout(() => {
          this.isProgrammaticScroll = false;
          this.scrollSyncLockTimer = null;
        }, 620);
      }
    }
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
    if (this.activeSolution().screenshots.length <= 1) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.isRtl() ? this.prevShot() : this.nextShot();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.isRtl() ? this.nextShot() : this.prevShot();
    }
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

  private transitionTo(solutionIdx: number, shotIdx: number, direction: WipeDirection): void {
    const outgoing = this.activeShot();
    const solutionChanged = solutionIdx !== this.activeIndex();

    this.outgoingShot.set(outgoing);
    this.activeIndex.set(solutionIdx);
    this.activeShotIndex.set(shotIdx);

    if (solutionChanged) {
      this.preloadSolutionScreens(this.solutions[solutionIdx]);
      queueMicrotask(() => this.syncRail(false));
    }

    if (this.isBrowser) {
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

  private setupScrollChoreography(): void {
    if (this.prefersReducedMotion()) return;

    void loadGsapWithScrollTrigger()
      .then(({ gsap, ScrollTrigger }) => {
        if (this.destroyed) return;
        this.gsapRef = gsap;

        if (this.visualFrameRef) {
          this.entranceTrigger = ScrollTrigger.create({
            trigger: this.sectionRootRef.nativeElement,
            start: 'top 78%',
            once: true,
            onEnter: () => {
              if (!this.visualFrameRef) return;
              gsap.fromTo(
                this.visualFrameRef.nativeElement,
                { clipPath: 'inset(7% 3% 7% 3% round 12px)' },
                {
                  clipPath: 'inset(0% 0% 0% 0% round 10px)',
                  duration: 0.95,
                  ease: 'expo.out',
                  clearProps: 'clipPath',
                },
              );
            },
          });
        }

        if (this.scrollTrackRef) {
          const total = this.solutions.length;
          const isDesktopSticky = () =>
            typeof window !== 'undefined' &&
            window.innerWidth >= 1024 &&
            window.innerHeight > 640;

          const applyStep = (step: number) => {
            if (this.isProgrammaticScroll || !isDesktopSticky()) return;
            if (step !== this.lastScrollStep) {
              const direction: WipeDirection = step > this.lastScrollStep ? 'up' : 'down';
              this.lastScrollStep = step;
              if (step !== this.activeIndex()) {
                this.ngZone.run(() => this.transitionTo(step, 0, direction));
              }
            }
          };

          this.stepTrigger = ScrollTrigger.create({
            trigger: this.scrollTrackRef.nativeElement,
            start: 'top top+=84',
            end: 'bottom bottom',
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!self.isActive) return;
              const step = Math.min(total - 1, Math.max(0, Math.floor(self.progress * total)));
              applyStep(step);
            },
            onLeave: () => applyStep(total - 1),
            onLeaveBack: () => applyStep(0),
          });

          if (typeof document !== 'undefined' && 'fonts' in document) {
            void document.fonts.ready.then(() => {
              if (!this.destroyed) {
                ScrollTrigger.refresh();
              }
            });
          }
        }
      })
      .catch(() => {
        // Ignore aborted dynamic import on teardown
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

    const slideEl = this.activeSlideRef?.nativeElement;
    const imgEl = this.activeImgRef?.nativeElement;
    const captionEl = this.captionBlockRef?.nativeElement;
    if (!slideEl || !imgEl) return;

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
