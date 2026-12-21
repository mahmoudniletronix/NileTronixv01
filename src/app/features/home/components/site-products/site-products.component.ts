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
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { loadGsap, loadGsapWithScrollTrigger } from '../../../../core/animation/gsap-loader';
import { SmoothScrollService } from '../../../../core/animation/smooth-scroll.service';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtMagneticDirective } from '../../../../shared/directives/nt-magnetic.directive';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { Product3DViewerComponent } from '../../../hardware/components/product-3d-viewer/product-3d-viewer.component';
import { HARDWARE_PRODUCTS_CATALOG } from '../../../hardware/data/hardware-products.data';
import { HardwareProductItem } from '../../../hardware/models/hardware-product.model';
import {
  PRODUCT_CATEGORIES,
  SITE_PRODUCTS_COPY,
} from '../../../site-products/data/site-products.data';
import { ProductCategoryId } from '../../../site-products/models/site-product.model';
import { LocalizedText } from '../../../solutions/models/solution.model';

@Component({
  selector: 'app-site-products',
  imports: [RouterLink, Product3DViewerComponent, NtIconComponent, NtMagneticDirective],
  templateUrl: './site-products.component.html',
  styleUrl: './site-products.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteProductsComponent implements AfterViewInit, OnDestroy {
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  @ViewChild('sectionRoot', { static: true }) private sectionRootRef!: ElementRef<HTMLElement>;
  @ViewChild('sectionHeader') private sectionHeaderRef?: ElementRef<HTMLElement>;
  @ViewChild('techDivider') private techDividerRef?: ElementRef<HTMLElement>;
  @ViewChild('studioCol') private studioColRef?: ElementRef<HTMLElement>;
  @ViewChild('dossierCopy') private dossierCopyRef?: ElementRef<HTMLElement>;
  @ViewChild('specRows') private specRowsRef?: ElementRef<HTMLElement>;

  protected readonly lang = this.langService.lang;
  protected readonly isRtl = this.langService.isRtl;

  protected route(path: string): string {
    return this.langService.localizePath(path);
  }

  protected requestHardwareDemo(event: Event): void {
    event.preventDefault();
    const product = this.activeProduct();
    this.contactIntent.requestDemo('hardware', `${product.modelCode} — ${this.t(product.name)}`);
    this.smoothScroll.scrollToElement('contact', { offset: -76, duration: 1.0 });
  }
  protected readonly copy = SITE_PRODUCTS_COPY;
  protected readonly categories = PRODUCT_CATEGORIES;

  protected readonly activeCategory = signal<ProductCategoryId>('kiosks');
  protected readonly activeModelIndex = signal<number>(0);

  protected readonly categoryProducts = computed<readonly HardwareProductItem[]>(() =>
    HARDWARE_PRODUCTS_CATALOG.filter((item) => item.category === this.activeCategory())
  );

  protected readonly activeProduct = computed<HardwareProductItem>(() => {
    const list = this.categoryProducts();
    return list[this.activeModelIndex()] ?? list[0];
  });

  protected readonly prevProduct = computed<HardwareProductItem | null>(() => {
    const list = this.categoryProducts();
    if (list.length <= 1) return null;
    const idx = (this.activeModelIndex() - 1 + list.length) % list.length;
    return list[idx] ?? null;
  });

  protected readonly nextProduct = computed<HardwareProductItem | null>(() => {
    const list = this.categoryProducts();
    if (list.length <= 1) return null;
    const idx = (this.activeModelIndex() + 1) % list.length;
    return list[idx] ?? null;
  });

  protected readonly formattedModelCounter = computed<string>(() => {
    const total = this.categoryProducts().length;
    const current = Math.min(this.activeModelIndex() + 1, Math.max(total, 1));
    return `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  });

  protected readonly viewerMode = signal<'3d' | 'photo'>('photo');
  protected readonly isStageDragging = signal<boolean>(false);
  protected readonly stageDragX = signal<number>(0);

  private touchStartX = 0;
  private touchStartY = 0;
  private dragAxis: 'x' | 'y' | null = null;

  private viewReady = false;
  private swapTimeline: ReturnType<typeof GsapType.timeline> | null = null;
  private entranceTimeline: ReturnType<typeof GsapType.timeline> | null = null;
  private entranceTrigger: ScrollTriggerType | null = null;
  private destroyed = false;

  constructor() {
    effect(() => {
      this.activeCategory();
      this.activeModelIndex();
      if (this.viewReady && this.isBrowser) {
        queueMicrotask(() => void this.animateDossierSwap());
      }
    });
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    if (!this.isBrowser || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    void loadGsapWithScrollTrigger().then(({ gsap, ScrollTrigger }) => {
      if (this.destroyed) return;
      this.entranceTrigger = ScrollTrigger.create({
        trigger: this.sectionRootRef.nativeElement,
        start: 'top 80%',
        once: true,
        onEnter: () => this.playSectionEntrance(gsap),
      });
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (!this.isBrowser) return;
    this.swapTimeline?.kill();
    this.entranceTimeline?.kill();
    this.entranceTrigger?.kill();
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected selectCategory(category: ProductCategoryId): void {
    if (this.activeCategory() !== category) {
      this.activeCategory.set(category);
      this.activeModelIndex.set(0);
      this.centerCategoryTabOnMobile(category);
    }
  }

  protected onCategoryKeydown(currentIdx: number, event: KeyboardEvent): void {
    const rtl = this.isRtl();
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (currentIdx + (rtl ? -1 : 1) + this.categories.length) % this.categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (currentIdx + (rtl ? 1 : -1) + this.categories.length) % this.categories.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = this.categories.length - 1;
    }

    if (nextIdx === null) return;
    event.preventDefault();
    const targetCat = this.categories[nextIdx];
    this.selectCategory(targetCat.id);
    if (this.isBrowser) {
      document.getElementById(`hardware-cat-${targetCat.id}`)?.focus();
    }
  }

  protected onViewerModeChange(mode: '3d' | 'photo'): void {
    this.viewerMode.set(mode);
    if (mode === '3d') {
      this.resetStageDrag();
    }
  }

  protected onStageTouchStart(event: TouchEvent): void {
    if (
      !this.isBrowser ||
      window.innerWidth >= 1024 ||
      this.viewerMode() === '3d' ||
      this.categoryProducts().length <= 1 ||
      event.touches.length !== 1
    ) {
      return;
    }
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
    this.dragAxis = null;
    this.stageDragX.set(0);
    this.isStageDragging.set(false);
  }

  protected onStageTouchMove(event: TouchEvent): void {
    if (
      !this.isBrowser ||
      window.innerWidth >= 1024 ||
      this.viewerMode() === '3d' ||
      this.categoryProducts().length <= 1 ||
      event.touches.length !== 1
    ) {
      return;
    }

    const dx = event.touches[0].clientX - this.touchStartX;
    const dy = event.touches[0].clientY - this.touchStartY;

    if (!this.dragAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this.dragAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (this.dragAxis === 'x') {
        this.isStageDragging.set(true);
      }
    }

    if (this.dragAxis !== 'x') return;
    if (event.cancelable) {
      event.preventDefault();
    }
    const clamped = Math.max(-140, Math.min(140, dx));
    this.stageDragX.set(clamped);
  }

  protected onStageTouchEnd(event: TouchEvent): void {
    if (this.dragAxis !== 'x') {
      this.resetStageDrag();
      return;
    }
    const dx =
      event.changedTouches.length > 0
        ? event.changedTouches[0].clientX - this.touchStartX
        : this.stageDragX();
    this.resetStageDrag();

    if (Math.abs(dx) < 44) return;
    const rtl = this.isRtl();
    if (dx < 0) {
      if (rtl) this.prevModel();
      else this.nextModel();
    } else {
      if (rtl) this.nextModel();
      else this.prevModel();
    }
  }

  protected onStageTouchCancel(): void {
    this.resetStageDrag();
  }

  protected activePlateTransform(): string | null {
    if (!this.isStageDragging()) return null;
    const dx = this.stageDragX();
    const progress = Math.min(1, Math.abs(dx) / 140);
    const scale = (1 - progress * 0.05).toFixed(3);
    return `translate3d(${dx.toFixed(1)}px, 0, 0) scale(${scale})`;
  }

  protected peekPlateTransform(side: -1 | 1): string | null {
    if (!this.isStageDragging()) return null;
    const dx = this.stageDragX();
    const rtl = this.isRtl();
    const dir = rtl ? -1 : 1;
    const progress = Math.min(1, Math.abs(dx) / 140);

    const draggingTowardNext = (dx < 0 && !rtl) || (dx > 0 && rtl);
    const draggingTowardPrev = (dx > 0 && !rtl) || (dx < 0 && rtl);

    if ((side === 1 && draggingTowardNext) || (side === -1 && draggingTowardPrev)) {
      const factor = (1 - progress * 0.28).toFixed(3);
      const scale = (0.86 + progress * 0.06).toFixed(3);
      return `translate3d(calc(var(--stage-side-x) * ${side * dir} * ${factor}), 0, 0) scale(${scale})`;
    }
    return null;
  }

  protected selectModel(index: number): void {
    if (index >= 0 && index < this.categoryProducts().length && index !== this.activeModelIndex()) {
      this.activeModelIndex.set(index);
    }
  }

  protected nextModel(): void {
    const total = this.categoryProducts().length;
    if (total <= 1) return;
    this.activeModelIndex.update((i) => (i + 1) % total);
  }

  protected prevModel(): void {
    const total = this.categoryProducts().length;
    if (total <= 1) return;
    this.activeModelIndex.update((i) => (i - 1 + total) % total);
  }

  private resetStageDrag(): void {
    this.dragAxis = null;
    this.isStageDragging.set(false);
    this.stageDragX.set(0);
  }

  private centerCategoryTabOnMobile(category: ProductCategoryId): void {
    if (!this.isBrowser || typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const tabEl = document.getElementById(`hardware-cat-${category}`);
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

  private playSectionEntrance(gsap: typeof GsapType): void {
    this.entranceTimeline?.kill();
    const dirSign = this.isRtl() ? -1 : 1;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });
    this.entranceTimeline = tl;

    if (this.sectionHeaderRef) {
      const root = this.sectionHeaderRef.nativeElement;
      const eyebrow = root.querySelector('.section-eyebrow');
      const title = root.querySelector('.section-headline');
      const desc = root.querySelector('.header-desc');

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0.25, x: -12 * dirSign },
          { opacity: 1, x: 0, duration: 0.55, clearProps: 'transform,opacity' },
          0
        );
      }
      if (title) {
        tl.fromTo(
          title,
          { opacity: 0.35, y: 22, clipPath: 'inset(0 0 100% 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.72,
            ease: 'power4.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.05
        );
      }
      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0.35, y: 16 },
          { opacity: 1, y: 0, duration: 0.58, clearProps: 'transform,opacity' },
          0.14
        );
      }
    }

    if (this.techDividerRef) {
      tl.fromTo(
        this.techDividerRef.nativeElement,
        { scaleX: 0, transformOrigin: this.isRtl() ? 'right center' : 'left center' },
        { scaleX: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform' },
        0.12
      );
    }

    if (this.studioColRef) {
      tl.fromTo(
        this.studioColRef.nativeElement,
        { opacity: 0.55, y: 20, scale: 0.988 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, clearProps: 'transform,opacity' },
        0.16
      );
    }

    if (this.specRowsRef?.nativeElement.children.length) {
      tl.fromTo(
        this.specRowsRef.nativeElement.children,
        { opacity: 0.4, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, clearProps: 'transform,opacity' },
        0.22
      );
    }
  }

  private async animateDossierSwap(): Promise<void> {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) return;

    const gsap = await loadGsap();
    if (this.destroyed) return;

    this.swapTimeline?.kill();
    const dirSign = this.isRtl() ? -1 : 1;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });
    this.swapTimeline = tl;

    if (this.dossierCopyRef) {
      tl.fromTo(
        this.dossierCopyRef.nativeElement,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.34, clearProps: 'transform' },
        0
      );
    }

    if (this.specRowsRef?.nativeElement.children.length) {
      tl.fromTo(
        this.specRowsRef.nativeElement.children,
        { opacity: 0, x: 12 * dirSign },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        0.06
      );
    }
  }
}
