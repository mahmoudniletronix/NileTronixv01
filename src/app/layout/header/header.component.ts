import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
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

export type NavSectionId = 'home' | 'solutions' | 'industries' | 'hardware' | 'references' | 'contact';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NtIconComponent, NtMagneticDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly smoothScroll = inject(SmoothScrollService);

  protected readonly lang = inject(LanguageService);
  protected readonly content = this.lang.content;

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

  protected readonly solutionsOpen = signal(false);
  protected readonly mobileDrawerOpen = signal(false);
  protected readonly mobileSolutionsOpen = signal(false);
  protected readonly activeSection = signal<NavSectionId>('home');
  protected readonly isScrolled = signal(false);
  protected readonly isHomeRoute = signal(true);
  protected readonly isOverDarkHero = computed(
    () => this.isHomeRoute() && !this.isScrolled() && !this.solutionsOpen()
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
    if (isHome !== this.isHomeRoute()) {
      this.isHomeRoute.set(isHome);
    }
  }

  private syncScrollState(): void {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const nextScrolled = scrollY >= this.cachedViewportHeight * 0.1;

    const currentUrl = LanguageService.stripLangPrefix(this.router.url);
    let nextSection: NavSectionId = 'home';

    if (currentUrl.startsWith('/solutions/')) {
      nextSection = 'solutions';
    } else if (this.isHomeRoute()) {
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

  protected navigateToSection(section: NavSectionId, event?: Event): void {
    event?.preventDefault();
    this.onNavigate();
    this.activeSection.set(section);

    if (!this.isBrowser) return;

    const homePath = this.lang.localizePath('/');
    const currentPath = (this.router.url.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    if (currentPath !== homePath) {
      this.router.navigate([homePath]).then(() => {
        setTimeout(() => this.smoothScrollTo(section), 60);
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

    this.smoothScroll.scrollToElement(section, {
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
    this.mobileDrawerOpen.update((open) => !open);
  }

  protected closeMobileDrawer(): void {
    this.mobileDrawerOpen.set(false);
    this.mobileSolutionsOpen.set(false);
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
