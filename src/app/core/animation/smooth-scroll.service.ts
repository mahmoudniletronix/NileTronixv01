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

  private pendingCancel: (() => void) | null = null;

  init(): Promise<void> {
    return Promise.resolve();
  }

  destroy(): void {
    this.cancelPendingScroll();
  }

  stop(): void {
    this.cancelPendingScroll();
  }

  start(): void {}

  cancelPendingScroll(): void {
    this.pendingCancel?.();
    this.pendingCancel = null;
  }

  scrollToTop(immediate = false): void {
    this.cancelPendingScroll();
    this.scrollTo(0, { immediate });
  }

  scrollToElement(elementId: string, options: SmoothScrollOptions = {}): void {
    if (!this.isBrowser) return;
    const el = this.document.getElementById(elementId);
    if (!el) return;
    this.scrollTo(el, options);
  }

  /**
   * Scrolls to an element that may not yet be mounted (after lazy route activation)
   * or whose vertical offset may shift while intermediate `@defer` blocks hydrate.
   * Immediately aborts any follow-up correction if the user interacts manually.
   */
  scrollToSectionReliably(elementId: string, options: SmoothScrollOptions = {}): void {
    if (!this.isBrowser) return;
    this.cancelPendingScroll();

    let cancelled = false;
    let rafId: number | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const cleanup = () => {
      if (cancelled) return;
      cancelled = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const id of timers) {
        clearTimeout(id);
      }
      timers.length = 0;
      window.removeEventListener('wheel', cleanup);
      window.removeEventListener('touchstart', cleanup);
      window.removeEventListener('pointerdown', cleanup);
      window.removeEventListener('keydown', onUserKey);
      if (this.pendingCancel === cleanup) {
        this.pendingCancel = null;
      }
    };

    const onUserKey = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        cleanup();
      }
    };

    this.pendingCancel = cleanup;
    window.addEventListener('wheel', cleanup, { passive: true });
    window.addEventListener('touchstart', cleanup, { passive: true });
    window.addEventListener('pointerdown', cleanup, { passive: true });
    window.addEventListener('keydown', onUserKey, { passive: true });

    const offset = options.offset ?? 0;
    let attempts = 0;

    const tryInitialScroll = () => {
      if (cancelled) return;
      const el = this.document.getElementById(elementId);
      if (!el) {
        if (++attempts < 30) {
          rafId = requestAnimationFrame(tryInitialScroll);
        } else {
          cleanup();
        }
        return;
      }

      this.scrollTo(el, options);

      const settleDelays = [180, 460, 820];
      settleDelays.forEach((delay, idx) => {
        const timerId = setTimeout(() => {
          if (cancelled) return;
          const target = this.document.getElementById(elementId);
          if (!target) {
            cleanup();
            return;
          }
          const delta = target.getBoundingClientRect().top + offset;
          if (Math.abs(delta) > 24) {
            this.scrollTo(target, { ...options, immediate: idx === settleDelays.length - 1 ? false : options.immediate });
          }
          if (idx === settleDelays.length - 1) {
            cleanup();
          }
        }, delay);
        timers.push(timerId);
      });
    };

    rafId = requestAnimationFrame(tryInitialScroll);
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
