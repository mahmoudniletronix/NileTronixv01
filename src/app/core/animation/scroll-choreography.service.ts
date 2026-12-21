import { Injectable } from '@angular/core';
import type GsapType from 'gsap';
import { loadGsapWithScrollTrigger } from './gsap-loader';

/**
 * Coordinates safe, GPU-accelerated GSAP ScrollTrigger choreography across
 * homepage sections: masked editorial headline lifts (Arabic RTL safe), subtle
 * desktop photography parallax, hairline datum draws, and progressive staggers.
 *
 * Critical guarantee: Content ALWAYS remains at opacity: 1 in its resting CSS state
 * (no immediateRender opacity: 0 hiding). Entrances fire strictly inside
 * ScrollTrigger `onEnter` callbacks once per section, ensuring full visibility during
 * deep-link jumps, fast scrolling, delayed JS, and full-page rendering.
 */
@Injectable({ providedIn: 'root' })
export class ScrollChoreographyService {
  async initHomeScrollAnimations(
    scopeEl: HTMLElement,
    isRtl: boolean
  ): Promise<(() => void) | null> {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return null;
    }

    const { gsap, ScrollTrigger } = await loadGsapWithScrollTrigger();

    const dirSign = isRtl ? -1 : 1;

    const animateEditorialHeader = (
      tl: ReturnType<typeof GsapType.timeline>,
      root: HTMLElement,
      eyebrowSel: string,
      titleSel: string,
      leadSel?: string
    ) => {
      const eyebrow = root.querySelector(eyebrowSel);
      const title = root.querySelector(titleSel);
      const lead = leadSel ? root.querySelector(leadSel) : null;

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0.25, x: -12 * dirSign },
          { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }

      if (title) {
        // Clip-path vertical reveal preserves connected Arabic glyphs cleanly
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

      if (lead) {
        tl.fromTo(
          lead,
          { opacity: 0.35, y: 16 },
          { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.14
        );
      }
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 0a. Subtle Desktop Hero Photography Parallax on Scroll Exit
      mm.add('(min-width: 1024px)', () => {
        const heroSection = scopeEl.querySelector<HTMLElement>('app-hero .hero');
        const heroBg = scopeEl.querySelector<HTMLElement>('app-hero .hero-image-bg');
        if (heroSection && heroBg) {
          gsap.to(heroBg, {
            yPercent: 10,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      });

      // 0b. Subtle Mobile / Tablet Full-Bleed Hero Visual Depth Parallax on Scroll
      mm.add('(max-width: 1023px)', () => {
        const heroMedia = scopeEl.querySelector<HTMLElement>('app-hero .hero-media-mobile');
        const heroInline = scopeEl.querySelector<HTMLElement>('app-hero .hero-image-inline');
        if (heroMedia && heroInline) {
          gsap.fromTo(
            heroInline,
            { yPercent: 0, scale: 1.02 },
            {
              yPercent: -5,
              scale: 1.07,
              ease: 'none',
              scrollTrigger: {
                trigger: heroMedia,
                start: 'top 75%',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }
      });

      // 1. Solutions Showcase (#solutions)
      const solutionsRoot = scopeEl.querySelector<HTMLElement>('#solutions');
      if (solutionsRoot) {
        ScrollTrigger.create({
          trigger: solutionsRoot,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            animateEditorialHeader(
              tl,
              solutionsRoot,
              '.section-eyebrow',
              '.section-headline',
              '.header-desc'
            );
          },
        });
      }

      // 2. Industries We Serve (#industries)
      const industriesRoot = scopeEl.querySelector<HTMLElement>('#industries');
      if (industriesRoot) {
        ScrollTrigger.create({
          trigger: industriesRoot,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            animateEditorialHeader(
              tl,
              industriesRoot,
              '.section-eyebrow',
              '.section-headline',
              '.header-desc'
            );

            const deck = industriesRoot.querySelector('.panels-deck');
            const panels = industriesRoot.querySelectorAll('.industry-panel');
            const caps = industriesRoot.querySelectorAll('.stage-cap-item');

            if (deck) {
              tl.fromTo(
                deck,
                { y: 22 },
                { y: 0, duration: 0.68, clearProps: 'transform' },
                0.12
              );
            }

            if (panels.length) {
              tl.fromTo(
                panels,
                { opacity: 0.6, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.52,
                  stagger: 0.045,
                  clearProps: 'transform,opacity',
                },
                0.14
              );
            }

            if (caps.length) {
              tl.fromTo(
                caps,
                { opacity: 0.35, x: -10 * dirSign },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.38,
                  stagger: 0.055,
                  clearProps: 'transform,opacity',
                },
                0.26
              );
            }
          },
        });
      }

      // 3. Hardware (#hardware) coordinates its own safe onEnter reveal

      // 4. Clients & References (#references)
      const refsRoot = scopeEl.querySelector<HTMLElement>('#references');
      if (refsRoot) {
        ScrollTrigger.create({
          trigger: refsRoot,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            animateEditorialHeader(
              tl,
              refsRoot,
              '.section-eyebrow',
              '.section-headline',
              '.header-desc'
            );

            const headerActions = refsRoot.querySelector('.header-actions');
            const marquee = refsRoot.querySelector('.marquee-shell, .references-grid');
            const countEl = refsRoot.querySelector<HTMLElement>('.partner-count strong');

            if (headerActions) {
              tl.fromTo(
                headerActions,
                { opacity: 0.35, y: 12 },
                { opacity: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity' },
                0.12
              );
            }

            if (marquee) {
              tl.fromTo(
                marquee,
                { opacity: 0.45, y: 16 },
                { opacity: 1, y: 0, duration: 0.62, clearProps: 'transform,opacity' },
                0.18
              );
            }

            if (countEl) {
              const targetNum = parseInt(countEl.textContent ?? '0', 10);
              if (targetNum > 0) {
                const counter = { val: 1 };
                tl.to(
                  counter,
                  {
                    val: targetNum,
                    duration: 0.95,
                    ease: 'power3.out',
                    onUpdate: () => {
                      countEl.textContent = `${Math.round(counter.val)}+`;
                    },
                  },
                  0.14
                );
              }
            }
          },
        });
      }

      // 5. Contact Us (#contact)
      const contactRoot = scopeEl.querySelector<HTMLElement>('#contact');
      if (contactRoot) {
        ScrollTrigger.create({
          trigger: contactRoot,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            animateEditorialHeader(
              tl,
              contactRoot,
              '.section-eyebrow',
              '.section-headline',
              '.section-desc'
            );

            const infoRows = contactRoot.querySelectorAll('.info-row');
            const mapFrame = contactRoot.querySelector('.map-frame');
            const formCol = contactRoot.querySelector('.contact-form-col');

            if (infoRows.length) {
              tl.fromTo(
                infoRows,
                { opacity: 0.35, x: -10 * dirSign },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.44,
                  stagger: 0.06,
                  clearProps: 'transform,opacity',
                },
                0.16
              );
            }

            if (mapFrame) {
              tl.fromTo(
                mapFrame,
                { opacity: 0.55, y: 18 },
                { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
                0.22
              );
            }

            if (formCol) {
              tl.fromTo(
                formCol,
                { opacity: 0.55, y: 22 },
                { opacity: 1, y: 0, duration: 0.64, clearProps: 'transform,opacity' },
                0.16
              );
            }
          },
        });
      }
    }, scopeEl);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }

  /**
   * Coordinates safe, GPU-composited GSAP entrance & scroll choreography for
   * the News & Guides editorial listing page. Resting CSS always stays at
   * opacity: 1 so SSR prerendering, reduced motion, and fast scroll never hide content.
   */
  async initNewsListAnimations(
    scopeEl: HTMLElement,
    isRtl: boolean,
  ): Promise<(() => void) | null> {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return null;
    }

    const { gsap, ScrollTrigger } = await loadGsapWithScrollTrigger();
    const dirSign = isRtl ? -1 : 1;

    const ctx = gsap.context(() => {
      // 1. Editorial Hero immediate entrance (Arabic-safe clipPath headline lift)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const eyebrow = scopeEl.querySelector('.hero-eyebrow');
      const title = scopeEl.querySelector('.hero-title');
      const lead = scopeEl.querySelector('.hero-lead');
      const metricRows = scopeEl.querySelectorAll('.hero-metric-row');
      const axisRule = scopeEl.querySelector('.hero-axis-rule');
      const filterTabs = scopeEl.querySelectorAll('.filter-tab');

      if (eyebrow) {
        heroTl.fromTo(
          eyebrow,
          { opacity: 0.3, x: -12 * dirSign },
          { opacity: 1, x: 0, duration: 0.48, clearProps: 'transform,opacity' },
          0,
        );
      }

      if (title) {
        heroTl.fromTo(
          title,
          { opacity: 0.35, y: 20, clipPath: 'inset(0 0 100% 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.68,
            ease: 'power4.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.04,
        );
      }

      if (lead) {
        heroTl.fromTo(
          lead,
          { opacity: 0.35, y: 14 },
          { opacity: 1, y: 0, duration: 0.54, clearProps: 'transform,opacity' },
          0.12,
        );
      }

      if (metricRows.length) {
        heroTl.fromTo(
          metricRows,
          { opacity: 0.35, x: 10 * dirSign },
          {
            opacity: 1,
            x: 0,
            duration: 0.44,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          0.14,
        );
      }

      if (axisRule) {
        heroTl.fromTo(
          axisRule,
          { scaleX: 0, transformOrigin: isRtl ? 'right center' : 'left center' },
          { scaleX: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform' },
          0.16,
        );
      }

      if (filterTabs.length) {
        heroTl.fromTo(
          filterTabs,
          { opacity: 0.4, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.035,
            clearProps: 'transform,opacity',
          },
          0.2,
        );
      }

      // 2. Interactive Split Dispatch Reveal (Index Ledger + Sticky Live Preview Stage)
      const rows = scopeEl.querySelectorAll<HTMLElement>('.news-row');
      const previewStage = scopeEl.querySelector<HTMLElement>('.dispatch-preview');

      if (rows.length) {
        heroTl.fromTo(
          rows,
          { opacity: 0.35, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.045,
            clearProps: 'transform,opacity',
          },
          0.16,
        );
      }

      if (previewStage) {
        heroTl.fromTo(
          previewStage,
          { opacity: 0.4, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.18,
        );
      }

      // 3. Closing CTA Band Reveal
      const closingBand = scopeEl.querySelector<HTMLElement>('.closing-cta');
      if (closingBand) {
        ScrollTrigger.create({
          trigger: closingBand,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            const copy = closingBand.querySelector('.closing-copy');
            const actions = closingBand.querySelector('.closing-actions');

            if (copy) {
              tl.fromTo(
                copy,
                { opacity: 0.35, y: 18 },
                { opacity: 1, y: 0, duration: 0.56, clearProps: 'transform,opacity' },
                0,
              );
            }

            if (actions) {
              tl.fromTo(
                actions,
                { opacity: 0.35, y: 14 },
                { opacity: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity' },
                0.1,
              );
            }
          },
        });
      }
    }, scopeEl);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }

  /**
   * Coordinates safe, GPU-composited GSAP entrance & scroll choreography for
   * News Article detail pages. Resting CSS always stays at opacity: 1.
   */
  async initNewsArticleAnimations(
    scopeEl: HTMLElement,
    isRtl: boolean,
  ): Promise<(() => void) | null> {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return null;
    }

    const { gsap, ScrollTrigger } = await loadGsapWithScrollTrigger();
    const dirSign = isRtl ? -1 : 1;

    const ctx = gsap.context(() => {
      // 1. Header Editorial Entrance
      const headerTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const meta = scopeEl.querySelector('.article-meta');
      const title = scopeEl.querySelector('.article-title');
      const factRows = scopeEl.querySelectorAll('.fact-row');
      const axisRule = scopeEl.querySelector('.article-axis-rule');
      const cover = scopeEl.querySelector('.article-cover-figure');

      if (meta) {
        headerTl.fromTo(
          meta,
          { opacity: 0.35, x: -10 * dirSign },
          { opacity: 1, x: 0, duration: 0.44, clearProps: 'transform,opacity' },
          0,
        );
      }

      if (title) {
        headerTl.fromTo(
          title,
          { opacity: 0.35, y: 20, clipPath: 'inset(0 0 100% 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.68,
            ease: 'power4.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.04,
        );
      }

      if (factRows.length) {
        headerTl.fromTo(
          factRows,
          { opacity: 0.35, x: 10 * dirSign },
          {
            opacity: 1,
            x: 0,
            duration: 0.42,
            stagger: 0.055,
            clearProps: 'transform,opacity',
          },
          0.12,
        );
      }

      if (axisRule) {
        headerTl.fromTo(
          axisRule,
          { scaleX: 0, transformOrigin: isRtl ? 'right center' : 'left center' },
          { scaleX: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform' },
          0.14,
        );
      }

      if (cover) {
        headerTl.fromTo(
          cover,
          { opacity: 0.72, y: 16, scale: 0.99 },
          { opacity: 1, y: 0, scale: 1, duration: 0.62, clearProps: 'transform,opacity' },
          0.16,
        );
      }

      // 2. Per-Section Subtle Scroll Reveal
      const sections = scopeEl.querySelectorAll<HTMLElement>('.article-section');
      sections.forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            const heading = section.querySelector('.section-heading-wrap');
            const figures = section.querySelectorAll('.article-figure');

            if (heading) {
              gsap.fromTo(
                heading,
                { opacity: 0.4, y: 14 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' },
              );
            }

            if (figures.length) {
              gsap.fromTo(
                figures,
                { opacity: 0.65, y: 16 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.56,
                  stagger: 0.08,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              );
            }
          },
        });
      });

      // 3. Closing CTA Reveal
      const closingBand = scopeEl.querySelector<HTMLElement>('.closing-cta');
      if (closingBand) {
        ScrollTrigger.create({
          trigger: closingBand,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            const copy = closingBand.querySelector('.closing-copy');
            const actions = closingBand.querySelector('.closing-actions');

            if (copy) {
              tl.fromTo(
                copy,
                { opacity: 0.35, y: 18 },
                { opacity: 1, y: 0, duration: 0.54, clearProps: 'transform,opacity' },
                0,
              );
            }

            if (actions) {
              tl.fromTo(
                actions,
                { opacity: 0.35, y: 14 },
                { opacity: 1, y: 0, duration: 0.48, clearProps: 'transform,opacity' },
                0.1,
              );
            }
          },
        });
      }
    }, scopeEl);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }
}
