import { DOCUMENT, Location, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { SmoothScrollService } from '../../core/animation/smooth-scroll.service';
import { LanguageService } from '../../core/i18n/language.service';
import { NtMagneticDirective } from '../../shared/directives/nt-magnetic.directive';
import { NtIconComponent } from '../../shared/ui/nt-icon.component';

export type NavSectionId =
  | 'home'
  | 'solutions'
  | 'industries'
  | 'hardware'
  | 'references'
  | 'news'
  | 'contact';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NtIconComponent, NtMagneticDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(Location);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly smoothScroll = inject(SmoothScrollService);

  protected readonly lang = inject(LanguageService);
  protected readonly content = this.lang.content;

  @ViewChild('scrollProgressBar') private scrollProgressBarRef?: ElementRef<HTMLElement>;
  @ViewChild('mobileDrawerEl') private mobileDrawerRef?: ElementRef<HTMLElement>;

  private static readonly HOME_PATHS = new Set([
    '',
    '/',
    '/solutions',
    '/industries',
    '/projects',
    '/about',
    '/contact',
    '/consultation',
  ]);

  private static readonly DARK_HERO_PATHS = new Set([
    ...HeaderComponent.HOME_PATHS,
    '/privacy',
    '/terms',
  ]);

  protected readonly solutionsOpen = signal(false);
  protected readonly mobileDrawerOpen = signal(false);
  protected readonly mobileSolutionsOpen = signal(false);
  protected readonly isDrawerDragging = signal(false);
  protected readonly activeSection = signal<NavSectionId | null>('home');
  protected readonly isScrolled = signal(false);
  protected readonly isHomeRoute = signal(true);
  protected readonly hasDarkHeroRoute = signal(true);
  protected readonly isOverDarkHero = computed(
    () => this.hasDarkHeroRoute() && !this.isScrolled() && !this.solutionsOpen()
  );

  private static readonly SECTION_ORDER: readonly Exclude<NavSectionId, 'home'>[] = [
    'contact',
    'references',
    'hardware',
    'industries',
    'solutions',
  ];

  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private openedViaHover = false;
  private scrollRafId: number | null = null;
  private routerSub: Subscription | null = null;
  private cachedViewportHeight = 800;
  private drawerTouchStartX: number | null = null;
  private drawerTouchStartY: number | null = null;
  private drawerDragOffset = 0;
  private drawerDraggingAxis: 'x' | 'y' | null = null;

  private readonly boundPassiveScroll = () => {
    if (this.scrollRafId !== null) return;
    this.scrollRafId = requestAnimationFrame(() => {
      this.scrollRafId = null;
      this.syncScrollState();
    });
  };

  private readonly boundResize = () => {
    this.cachedViewportHeight = window.innerHeight || 800;
    this.boundPassiveScroll();
  };

  constructor() {
    this.syncRouteState(this.router.url);

    effect(() => {
      const locked = this.mobileDrawerOpen();
      this.document.body?.classList.toggle('nt-scroll-locked', locked);
      if (locked) {
        this.smoothScroll.stop();
      } else {
        this.smoothScroll.start();
      }
    });
  }

  ngOnInit(): void {
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncRouteState(event.urlAfterRedirects);
        if (this.isBrowser) {
          this.syncScrollState();
        }
      });

    if (!this.isBrowser) return;
    this.cachedViewportHeight = window.innerHeight || 800;
    this.syncScrollState();
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.boundPassiveScroll, { passive: true });
      window.addEventListener('resize', this.boundResize, { passive: true });
    });
  }

  ngOnDestroy(): void {
    this.clearCloseTimer();
    this.routerSub?.unsubscribe();
    this.routerSub = null;
    if (this.scrollRafId !== null) {
      cancelAnimationFrame(this.scrollRafId);
      this.scrollRafId = null;
    }
    if (this.isBrowser) {
      window.removeEventListener('scroll', this.boundPassiveScroll);
      window.removeEventListener('resize', this.boundResize);
    }
    this.smoothScroll.start();
    this.document.body?.classList.remove('nt-scroll-locked');
  }

  private syncRouteState(url: string): void {
    const cleanPath = LanguageService.stripLangPrefix(url);
    const isHome = HeaderComponent.HOME_PATHS.has(cleanPath);
    const hasDarkHero = HeaderComponent.DARK_HERO_PATHS.has(cleanPath);
    if (isHome !== this.isHomeRoute()) {
      this.isHomeRoute.set(isHome);
    }
    if (hasDarkHero !== this.hasDarkHeroRoute()) {
      this.hasDarkHeroRoute.set(hasDarkHero);
    }
    if (cleanPath === '/news' || cleanPath.startsWith('/news/')) {
      if (this.activeSection() !== 'news') {
        this.activeSection.set('news');
      }
    } else if (!isHome && !cleanPath.startsWith('/solutions/') && this.activeSection() !== null) {
      this.activeSection.set(null);
    }
  }

  private syncScrollState(): void {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const nextScrolled = scrollY >= this.cachedViewportHeight * 0.1;

    // Direct DOM update for mobile reading progress bar (zero Angular CD cost)
    const barEl = this.scrollProgressBarRef?.nativeElement;
    if (barEl) {
      const maxScroll = Math.max(
        1,
        this.document.documentElement.scrollHeight - this.cachedViewportHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      barEl.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const currentUrl = LanguageService.stripLangPrefix(this.router.url);
    let nextSection: NavSectionId | null = null;

    if (currentUrl.startsWith('/solutions/')) {
      nextSection = 'solutions';
    } else if (currentUrl === '/news' || currentUrl.startsWith('/news/')) {
      nextSection = 'news';
    } else if (this.isHomeRoute()) {
      nextSection = 'home';
      const activationLine = 190;
      for (const id of HeaderComponent.SECTION_ORDER) {
        const el = this.document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= activationLine) {
          nextSection = id;
          break;
        }
      }
    }

    if (nextScrolled !== this.isScrolled() || nextSection !== this.activeSection()) {
      this.ngZone.run(() => {
        if (nextScrolled !== this.isScrolled()) {
          this.isScrolled.set(nextScrolled);
        }
        if (nextSection !== this.activeSection()) {
          this.activeSection.set(nextSection);
        }
      });
    }
  }

  protected sectionHref(fragment?: string): string {
    const homePath = this.lang.localizePath('/');
    const external = this.location.prepareExternalUrl(homePath);
    return fragment ? `${external}#${fragment}` : external;
  }

  protected navigateToSection(section: NavSectionId, event?: Event): void {
    if (event instanceof MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
    }

    event?.preventDefault();
    this.onNavigate();
    this.activeSection.set(section);

    if (!this.isBrowser) return;

    const homePath = this.lang.localizePath('/');
    const currentPath = (this.router.url.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    if (!this.isHomeRoute() || currentPath !== homePath) {
      void this.router.navigate([homePath]).then(() => {
        this.smoothScrollTo(section);
      });
      return;
    }

    this.smoothScrollTo(section);
  }

  private smoothScrollTo(section: NavSectionId): void {
    if (section === 'home') {
      this.smoothScroll.scrollToTop();
      return;
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    const scrollOffset = section === 'solutions' && !isMobile ? -76 : isMobile ? -84 : -82;

    this.smoothScroll.scrollToSectionReliably(section, {
      offset: scrollOffset,
      duration: 0.95,
    });
  }

  protected openSolutionsMenu(): void {
    this.clearCloseTimer();
    if (!this.solutionsOpen()) {
      this.openedViaHover = true;
      this.solutionsOpen.set(true);
    }
  }

  protected scheduleCloseSolutionsMenu(): void {
    this.clearCloseTimer();
    this.closeTimer = setTimeout(() => {
      this.solutionsOpen.set(false);
      this.openedViaHover = false;
    }, 140);
  }

  protected toggleSolutionsMenu(): void {
    this.clearCloseTimer();
    if (this.solutionsOpen() && this.openedViaHover) {
      this.openedViaHover = false;
      return;
    }
    this.openedViaHover = false;
    this.solutionsOpen.update((open) => !open);
  }

  protected closeSolutionsMenu(): void {
    this.clearCloseTimer();
    this.openedViaHover = false;
    this.solutionsOpen.set(false);
  }

  protected toggleMobileDrawer(): void {
    this.resetDrawerDragStyle();
    this.mobileDrawerOpen.update((open) => !open);
  }

  protected closeMobileDrawer(): void {
    this.resetDrawerDragStyle();
    this.mobileDrawerOpen.set(false);
    this.mobileSolutionsOpen.set(false);
  }

  protected onDrawerTouchStart(event: TouchEvent): void {
    if (!this.mobileDrawerOpen() || event.touches.length !== 1) return;
    this.drawerTouchStartX = event.touches[0].clientX;
    this.drawerTouchStartY = event.touches[0].clientY;
    this.drawerDragOffset = 0;
    this.drawerDraggingAxis = null;
  }

  protected onDrawerTouchMove(event: TouchEvent): void {
    if (
      !this.mobileDrawerOpen() ||
      this.drawerTouchStartX === null ||
      this.drawerTouchStartY === null ||
      event.touches.length !== 1
    ) {
      return;
    }

    const dx = event.touches[0].clientX - this.drawerTouchStartX;
    const dy = event.touches[0].clientY - this.drawerTouchStartY;

    if (!this.drawerDraggingAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this.drawerDraggingAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (this.drawerDraggingAxis === 'x') {
        this.isDrawerDragging.set(true);
      }
    }

    if (this.drawerDraggingAxis !== 'x') return;

    const isRtl = this.lang.isRtl();
    // LTR drawer sits on right edge -> swipe right (dx > 0) closes; RTL sits on left edge -> swipe left (dx < 0) closes
    const closingDelta = isRtl ? Math.min(0, dx) : Math.max(0, dx);
    this.drawerDragOffset = closingDelta;

    const drawer = this.mobileDrawerRef?.nativeElement;
    if (drawer) {
      drawer.style.transform = `translate3d(${closingDelta}px, 0, 0)`;
    }
  }

  protected onDrawerTouchEnd(): void {
    if (this.drawerTouchStartX === null) return;
    const dragged = Math.abs(this.drawerDragOffset);
    this.drawerTouchStartX = null;
    this.drawerTouchStartY = null;
    this.drawerDraggingAxis = null;
    this.drawerDragOffset = 0;
    this.isDrawerDragging.set(false);
    this.resetDrawerDragStyle();

    if (dragged >= 72) {
      this.closeMobileDrawer();
    }
  }

  private resetDrawerDragStyle(): void {
    const drawer = this.mobileDrawerRef?.nativeElement;
    if (drawer) {
      drawer.style.transform = '';
    }
  }

  protected toggleMobileSolutions(): void {
    this.mobileSolutionsOpen.update((open) => !open);
  }

  protected onNavigate(): void {
    this.closeSolutionsMenu();
    this.closeMobileDrawer();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.solutionsOpen()) {
      this.closeSolutionsMenu();
    }
    if (this.mobileDrawerOpen()) {
      this.closeMobileDrawer();
    }
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.solutionsOpen()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.closeSolutionsMenu();
    }
  }

  private clearCloseTimer(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }
}
