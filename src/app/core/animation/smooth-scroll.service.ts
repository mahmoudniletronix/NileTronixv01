import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

export interface SmoothScrollOptions {
  readonly offset?: number;
  readonly duration?: number;
  readonly immediate?: boolean;
}

/**
 * Provides native programmatic scrolling helpers (`scrollToTop`, `scrollToElement`, `scrollTo`)
 * while leaving user wheel and touch scrolling completely native and unthrottled.
 */
@Injectable({ providedIn: 'root' })
export class SmoothScrollService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly document = inject(DOCUMENT);

  init(): Promise<void> {
    return Promise.resolve();
  }

  destroy(): void {}

  stop(): void {}

  start(): void {}

  scrollToTop(immediate = false): void {
    this.scrollTo(0, { immediate });
  }

  scrollToElement(elementId: string, options: SmoothScrollOptions = {}): void {
    if (!this.isBrowser) return;
    const el = this.document.getElementById(elementId);
    if (!el) return;
    this.scrollTo(el, options);
  }

  scrollTo(target: number | HTMLElement, options: SmoothScrollOptions = {}): void {
    if (!this.isBrowser) return;

    const offset = options.offset ?? 0;
    const immediate = Boolean(options.immediate || this.prefersReducedMotion());

    let targetY = 0;
    if (typeof target === 'number') {
      targetY = Math.max(0, target + offset);
    } else {
      const rect = target.getBoundingClientRect();
      targetY = Math.max(0, rect.top + window.scrollY + offset);
    }

    window.scrollTo({
      top: targetY,
      behavior: immediate ? 'auto' : 'smooth',
    });
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
