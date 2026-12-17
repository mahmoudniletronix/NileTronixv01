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

  protected selectModel(index: number): void {
    if (index >= 0 && index < this.categoryProducts().length && index !== this.activeModelIndex()) {
      this.activeModelIndex.set(index);
      this.scrollStudioIntoViewOnMobile();
    }
  }

  protected nextModel(): void {
    const total = this.categoryProducts().length;
    if (total <= 1) return;
    this.activeModelIndex.update((i) => (i + 1) % total);
    this.scrollStudioIntoViewOnMobile();
  }

  protected prevModel(): void {
    const total = this.categoryProducts().length;
    if (total <= 1) return;
    this.activeModelIndex.update((i) => (i - 1 + total) % total);
    this.scrollStudioIntoViewOnMobile();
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

  private scrollStudioIntoViewOnMobile(): void {
    if (!this.isBrowser || typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const studioEl = this.studioColRef?.nativeElement;
    if (!studioEl) return;
    const rect = studioEl.getBoundingClientRect();
    // Only scroll back up to 3D viewer if it scrolled mostly out of view
    if (rect.top < 72 || rect.bottom < 200) {
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, rect.top + window.scrollY - 82),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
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
