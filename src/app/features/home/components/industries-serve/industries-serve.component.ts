import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type GsapType from 'gsap';
import { loadGsap } from '../../../../core/animation/gsap-loader';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import {
  INDUSTRIES_CATALOG,
  INDUSTRIES_SECTION_COPY,
} from '../../../industries/data/industries.data';
import { IndustryId, IndustryItem } from '../../../industries/models/industry.model';
import { LocalizedText } from '../../../solutions/models/solution.model';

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
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('stageImg') private stageImgRef?: ElementRef<HTMLElement>;
  @ViewChild('stageCopy') private stageCopyRef?: ElementRef<HTMLElement>;
  @ViewChild('stageList') private stageListRef?: ElementRef<HTMLElement>;

  protected readonly lang = this.langService.lang;
  protected readonly isRtl = this.langService.isRtl;

  protected route(path: string): string {
    return this.langService.localizePath(path);
  }
  protected readonly copy = INDUSTRIES_SECTION_COPY;
  protected readonly industries = INDUSTRIES_CATALOG;
  protected readonly total = INDUSTRIES_CATALOG.length;

  protected readonly selectedId = signal<IndustryId>('healthcare');

  protected readonly activeIndex = computed(() => {
    const idx = this.industries.findIndex((item) => item.id === this.selectedId());
    return idx >= 0 ? idx : 0;
  });

  protected readonly activeIndustry = computed<IndustryItem>(
    () => this.industries[this.activeIndex()] ?? this.industries[0]
  );

  private viewReady = false;
  private activeTimeline: ReturnType<typeof GsapType.timeline> | null = null;
  private destroyed = false;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private swipeDir: -1 | 0 | 1 = 0;

  constructor() {
    effect(() => {
      const currentId = this.selectedId();
      if (this.viewReady && this.isBrowser) {
        queueMicrotask(() => {
          void this.animateActivePanel();
          this.centerActiveTabOnMobile(currentId);
        });
      }
    });
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (!this.isBrowser) return;
    this.activeTimeline?.kill();
    this.activeTimeline = null;
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected selectIndustry(id: IndustryId): void {
    if (this.selectedId() !== id) {
      const nextIdx = this.industries.findIndex((item) => item.id === id);
      this.swipeDir = nextIdx > this.activeIndex() ? 1 : -1;
      this.selectedId.set(id);
    }
  }

  protected selectByIndex(index: number): void {
    const target = this.industries[index];
    if (target && target.id !== this.selectedId()) {
      this.swipeDir = index > this.activeIndex() ? 1 : -1;
      this.selectedId.set(target.id);
    }
  }

  protected next(): void {
    this.swipeDir = 1;
    const target = this.industries[(this.activeIndex() + 1) % this.total];
    if (target) this.selectedId.set(target.id);
  }

  protected prev(): void {
    this.swipeDir = -1;
    const target = this.industries[(this.activeIndex() - 1 + this.total) % this.total];
    if (target) this.selectedId.set(target.id);
  }

  protected onStageTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  protected onStageTouchEnd(event: TouchEvent): void {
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

    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    const rtl = this.isRtl();
    if ((deltaX < 0 && !rtl) || (deltaX > 0 && rtl)) {
      this.next();
    } else {
      this.prev();
    }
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

  private async animateActivePanel(): Promise<void> {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) return;

    const gsap = await loadGsap();
    if (this.destroyed) return;

    this.activeTimeline?.kill();
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    const rtlSign = this.isRtl() ? -1 : 1;
    const slideX = this.swipeDir !== 0 ? this.swipeDir * 18 * rtlSign : 0;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });
    this.activeTimeline = tl;

    if (isMobile && this.stageImgRef) {
      tl.fromTo(
        this.stageImgRef.nativeElement,
        { opacity: 0.4, scale: 1.06, x: slideX },
        {
          opacity: 0.96,
          scale: 1,
          x: 0,
          duration: 0.48,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        },
        0
      );
    }

    if (this.stageCopyRef) {
      tl.fromTo(
        this.stageCopyRef.nativeElement,
        { opacity: 0.35, y: isMobile ? 10 : 8, x: isMobile ? slideX * 0.45 : 0 },
        { opacity: 1, y: 0, x: 0, duration: 0.3, clearProps: 'transform,opacity' },
        0.04
      );
    }

    if (this.stageListRef?.nativeElement.children.length) {
      tl.fromTo(
        this.stageListRef.nativeElement.children,
        { opacity: 0.35, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: 0.04,
          clearProps: 'transform,opacity',
        },
        0.09
      );
    }
  }

  private centerActiveTabOnMobile(id: IndustryId): void {
    if (!this.isBrowser || typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const tabEl = document.getElementById(`industry-tab-${id}`);
    if (!tabEl) return;
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tabEl.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }
}
