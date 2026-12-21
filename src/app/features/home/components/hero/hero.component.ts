import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SmoothScrollService } from '../../../../core/animation/smooth-scroll.service';
import { HeroIndicatorItem, LanguageService } from '../../../../core/i18n/language.service';
import { NtMagneticDirective } from '../../../../shared/directives/nt-magnetic.directive';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, NtIconComponent, NtMagneticDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  private readonly lang = inject(LanguageService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly content = this.lang.content;

  protected route(path: string): string {
    return this.lang.localizePath(path);
  }

  private visibilityObserver: IntersectionObserver | null = null;

  protected indicatorTarget(id: HeroIndicatorItem['id']): string {
    switch (id) {
      case 'software':
        return 'solutions';
      case 'hardware':
        return 'hardware';
      case 'integration':
        return 'industries';
    }
  }

  protected scrollToSection(sectionId: string, event: Event): void {
    if (event instanceof MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
    }
    event.preventDefault();
    const isMobile = this.isBrowser && window.innerWidth < 1024;
    this.smoothScroll.scrollToSectionReliably(sectionId, {
      offset: isMobile ? -84 : -76,
      duration: 1.0,
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    if (typeof IntersectionObserver !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        this.visibilityObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            this.hostRef.nativeElement.classList.toggle('is-offscreen', !entry.isIntersecting);
          },
          { threshold: 0.01 }
        );
        this.visibilityObserver.observe(this.hostRef.nativeElement);
      });
    }
  }

  ngOnDestroy(): void {
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = null;
  }
}
