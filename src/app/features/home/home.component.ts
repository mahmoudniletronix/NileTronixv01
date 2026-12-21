import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { ScrollChoreographyService } from '../../core/animation/scroll-choreography.service';
import { SmoothScrollService } from '../../core/animation/smooth-scroll.service';
import { LanguageService } from '../../core/i18n/language.service';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { EditorialStatementComponent } from './components/editorial-statement/editorial-statement.component';
import { HeroComponent } from './components/hero/hero.component';
import { HomeFaqComponent } from './components/home-faq/home-faq.component';
import { IndustriesServeComponent } from './components/industries-serve/industries-serve.component';
import { ReferencesComponent } from './components/references/references.component';
import { SiteProductsComponent } from './components/site-products/site-products.component';
import { SolutionsShowcaseComponent } from './components/solutions-showcase/solutions-showcase.component';

const ROUTE_TO_SECTION: Readonly<Record<string, string>> = {
  '/solutions': 'solutions',
  '/industries': 'industries',
  '/projects': 'hardware',
  '/about': 'references',
  '/contact': 'contact',
  '/consultation': 'contact',
};

const VALID_HOME_FRAGMENTS = new Set([
  'solutions',
  'industries',
  'hardware',
  'references',
  'faq',
  'contact',
]);

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    SolutionsShowcaseComponent,
    EditorialStatementComponent,
    IndustriesServeComponent,
    SiteProductsComponent,
    ReferencesComponent,
    HomeFaqComponent,
    ContactSectionComponent,
  ],
  template: `
    <app-hero />
    <app-solutions-showcase id="solutions" />
    <app-editorial-statement />
    @defer (hydrate on viewport) {
      <app-industries-serve id="industries" />
    } @placeholder {
      <section id="industries" style="min-height: 720px" aria-hidden="true"></section>
    }
    @defer (hydrate on viewport) {
      <app-site-products id="hardware" />
    } @placeholder {
      <section id="hardware" style="min-height: 780px" aria-hidden="true"></section>
    }
    @defer (hydrate on viewport) {
      <app-references id="references" />
    } @placeholder {
      <section id="references" style="min-height: 460px" aria-hidden="true"></section>
    }
    <app-home-faq id="faq" />
    @defer (hydrate on viewport) {
      <app-contact-section id="contact" />
    } @placeholder {
      <section id="contact" style="min-height: 760px" aria-hidden="true"></section>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly langService = inject(LanguageService);
  private readonly scrollChoreography = inject(ScrollChoreographyService);
  private readonly smoothScroll = inject(SmoothScrollService);

  private readonly viewReady = signal(false);
  private cleanupScroll: (() => void) | null = null;
  private routerSub: Subscription | null = null;
  private animGeneration = 0;
  private destroyed = false;

  constructor() {
    effect(() => {
      const ready = this.viewReady();
      const rtl = this.langService.isRtl();
      if (!ready || !this.isBrowser) return;

      const gen = ++this.animGeneration;
      this.cleanupScroll?.();
      this.cleanupScroll = null;

      void this.scrollChoreography
        .initHomeScrollAnimations(this.hostEl.nativeElement, rtl)
        .then((cleanup) => {
          if (this.destroyed || gen !== this.animGeneration) {
            cleanup?.();
          } else {
            this.cleanupScroll = cleanup;
          }
        });
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    this.viewReady.set(true);
    this.scrollToRouteTarget(this.router.url, true);

    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (this.langService.isRestoringLanguageSwitchScroll()) return;
        this.scrollToRouteTarget(event.urlAfterRedirects, false);
      });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.animGeneration++;
    this.routerSub?.unsubscribe();
    this.routerSub = null;
    this.cleanupScroll?.();
    this.cleanupScroll = null;
  }

  private scrollToRouteTarget(url: string, isInitialLoad: boolean): void {
    const hashIdx = url.indexOf('#');
    const fragment = hashIdx >= 0 ? url.slice(hashIdx + 1) : '';
    const basePath = LanguageService.stripLangPrefix(url);

    let targetId: string | null = null;
    if (fragment && VALID_HOME_FRAGMENTS.has(fragment)) {
      targetId = fragment;
    } else if (ROUTE_TO_SECTION[basePath]) {
      targetId = ROUTE_TO_SECTION[basePath];
    }

    if (!targetId) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    const offset = targetId === 'solutions' && !isMobile ? -76 : isMobile ? -84 : -82;

    this.smoothScroll.scrollToSectionReliably(targetId, {
      offset,
      immediate: isInitialLoad,
    });
  }
}
