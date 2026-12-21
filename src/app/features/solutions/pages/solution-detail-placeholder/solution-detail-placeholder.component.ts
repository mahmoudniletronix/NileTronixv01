import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  SOLUTION_SLUG_TO_TOPIC,
  buildWhatsAppUrl,
} from '../../../../core/contact/company-contact';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { NotFoundComponent } from '../../../not-found/not-found.component';
import { SOLUTIONS_CATALOG, SOLUTIONS_SECTION_COPY } from '../../data/solutions.data';
import { LocalizedText } from '../../models/solution.model';

@Component({
  selector: 'app-solution-detail-placeholder',
  imports: [RouterLink, NtIconComponent, NotFoundComponent],
  template: `
    @if (isFound()) {
    <article class="solution-page">
      <!-- Top Navigation Bar: Back + Sibling System Switcher -->
      <div class="solution-topbar">
        <div class="nt-container topbar-inner">
          <a class="back-link" [routerLink]="routePath('/')" fragment="solutions">
            <app-nt-icon name="arrow-left" class="nt-dir-icon" [size]="15" />
            <span>{{ t(copy.backToSolutions) }}</span>
          </a>

          <nav
            class="sibling-nav"
            [attr.aria-label]="lang() === 'ar' ? 'أنظمة نايلترونيكس' : 'Niletronix Systems'"
          >
            @for (item of catalog; track item.slug) {
              <a
                class="sibling-link"
                [routerLink]="routePath(item.route)"
                [class.is-active]="item.slug === solution().slug"
                [attr.aria-current]="item.slug === solution().slug ? 'page' : null"
              >
                {{ t(item.productCode) }}
              </a>
            }
          </nav>
        </div>
      </div>

      <!-- Hero Editorial Overview (Open Canvas + Key Technical Facts) -->
      <header class="solution-hero">
        <div class="nt-container hero-grid">
          <div class="hero-lead">
            <p class="hero-eyebrow">{{ t(solution().navLabel) }}</p>
            <h1 class="hero-title">{{ t(solution().title) }}</h1>
            <p class="hero-value">{{ t(solution().valueStatement) }}</p>

            <div class="hero-actions">
              <a
                class="primary-cta"
                [routerLink]="routePath('/')"
                fragment="contact"
                [queryParams]="{
                  intent: 'demo',
                  topic: contactTopicId(),
                  product: t(solution().productCode),
                }"
                (click)="onRequestDemo()"
              >
                <span>{{
                  lang() === 'ar'
                    ? 'اطلب عرضاً تجريبياً لـ ' + t(solution().productCode)
                    : 'Request ' + t(solution().productCode) + ' Demo'
                }}</span>
                <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="15" />
              </a>

              <a
                class="wa-cta"
                [href]="productWhatsAppHref()"
                target="_blank"
                rel="noopener noreferrer"
              >
                <app-nt-icon name="whatsapp" [size]="16" />
                <span>{{ lang() === 'ar' ? 'واتساب المبيعات' : 'WhatsApp Sales' }}</span>
              </a>

              <a class="secondary-cta" [routerLink]="routePath('/')" fragment="hardware">
                <span>{{ lang() === 'ar' ? 'استعرض الأجهزة المتوافقة' : 'Inspect Hardware' }}</span>
                <app-nt-icon name="arrow-up-right" class="nt-dir-icon" [size]="14" />
              </a>
            </div>
          </div>

          <dl
            class="spec-matrix"
            [attr.aria-label]="lang() === 'ar' ? 'المواصفات الأساسية' : 'Key System Specifications'"
          >
            @for (spec of solution().specs; track spec.label.en) {
              <div class="spec-row">
                <dt class="spec-key">{{ t(spec.label) }}</dt>
                <dd class="spec-val">{{ t(spec.value) }}</dd>
              </div>
            }
          </dl>
        </div>
      </header>

      <!-- Interactive Product Stage (Real System Screens + Lightbox) -->
      <section
        class="stage-band"
        [attr.aria-label]="t(copy.galleryLabel)"
      >
        <div class="nt-container stage-inner">
          <div class="stage-bar">
            <div class="stage-counter">
              <span class="counter-current">{{ formatIndex(activeShotIndex() + 1) }}</span>
              <span class="counter-sep" aria-hidden="true">/</span>
              <span class="counter-total">{{ formatIndex(solution().screenshots.length) }}</span>
            </div>

            <div class="stage-controls">
              @if (solution().screenshots.length > 1) {
                <button
                  type="button"
                  class="stage-btn"
                  [attr.aria-label]="t(copy.prevScreenshot)"
                  (click)="prevShot()"
                >
                  <app-nt-icon name="arrow-left" class="nt-dir-icon" [size]="16" />
                </button>
                <button
                  type="button"
                  class="stage-btn"
                  [attr.aria-label]="t(copy.nextScreenshot)"
                  (click)="nextShot()"
                >
                  <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="16" />
                </button>
              }
              <button
                type="button"
                class="stage-btn"
                [attr.aria-label]="t(copy.openFullscreen)"
                [attr.title]="t(copy.openFullscreen)"
                (click)="openLightbox()"
              >
                <app-nt-icon name="expand" [size]="15" />
              </button>
            </div>
          </div>

          <figure class="stage-figure">
            <button
              type="button"
              class="stage-frame-btn"
              [attr.aria-label]="t(copy.openFullscreen)"
              (click)="openLightbox()"
            >
              <img
                class="stage-img"
                [src]="activeShot().src"
                [alt]="t(activeShot().alt)"
                [width]="activeShot().width"
                [height]="activeShot().height"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
            </button>
            <figcaption class="stage-caption">{{ t(activeShot().caption) }}</figcaption>
          </figure>

          @if (solution().screenshots.length > 1) {
            <div class="shot-strip" role="tablist" [attr.aria-label]="t(copy.galleryLabel)">
              @for (shot of solution().screenshots; track shot.id; let idx = $index) {
                <button
                  type="button"
                  role="tab"
                  class="shot-tab"
                  [class.is-active]="idx === activeShotIndex()"
                  [attr.aria-selected]="idx === activeShotIndex()"
                  (click)="selectShot(idx)"
                >
                  <span class="shot-tab-num">{{ formatIndex(idx + 1) }}</span>
                  <span class="shot-tab-label">{{ t(shot.alt) }}</span>
                </button>
              }
            </div>
          }
        </div>
      </section>

      <!-- Engineering Capabilities + 3-Step Operational Architecture -->
      <section class="editorial-band">
        <div class="nt-container editorial-grid">
          <div class="editorial-col">
            <p class="section-eyebrow">
              {{ lang() === 'ar' ? 'القدرات التشغيلية' : 'ENGINEERING CAPABILITIES' }}
            </p>
            <h2 class="section-title">{{ t(copy.capabilitiesHeading) }}</h2>

            <ol class="numbered-list">
              @for (cap of solution().capabilities; track cap.en; let idx = $index) {
                <li class="numbered-row">
                  <span class="row-num" aria-hidden="true">{{ formatIndex(idx + 1) }}</span>
                  <span class="row-text">{{ t(cap) }}</span>
                </li>
              }
            </ol>
          </div>

          <div class="editorial-col">
            <p class="section-eyebrow">
              {{ lang() === 'ar' ? 'معمارية التشغيل' : 'OPERATIONAL WORKFLOW' }}
            </p>
            <h2 class="section-title">
              {{ lang() === 'ar' ? 'كيف تعمل المنظومة' : 'From Field Layer to Command' }}
            </h2>

            <ol class="arch-list">
              @for (step of solution().architectureSteps; track step.phase.en) {
                <li class="arch-step">
                  <p class="arch-phase">{{ t(step.phase) }}</p>
                  <h3 class="arch-title">{{ t(step.title) }}</h3>
                  <p class="arch-detail">{{ t(step.detail) }}</p>
                </li>
              }
            </ol>
          </div>
        </div>
      </section>

      <!-- Paired Field Hardware & Infrastructure -->
      <section class="hardware-band">
        <div class="nt-container hardware-inner">
          <div class="hardware-header">
            <div>
              <p class="section-eyebrow">
                {{ lang() === 'ar' ? 'منظومة الأجهزة والبنية التحتية' : 'INTEGRATED HARDWARE ECOSYSTEM' }}
              </p>
              <h2 class="section-title">
                {{ lang() === 'ar' ? 'الأجهزة المتكاملة مع النظام' : 'Field Hardware Built for This Platform' }}
              </h2>
            </div>

            <a class="inline-link" [routerLink]="routePath('/')" fragment="hardware">
              <span>{{ lang() === 'ar' ? 'استوديو الأجهزة ثلاثي الأبعاد' : 'Explore 3D Hardware Studio' }}</span>
              <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="15" />
            </a>
          </div>

          <div class="hardware-columns">
            @for (hw of solution().hardwareEcosystem; track hw.code) {
              <div class="hw-item">
                <span class="hw-code">{{ hw.code }}</span>
                <h3 class="hw-name">{{ t(hw.name) }}</h3>
                <p class="hw-role">{{ t(hw.role) }}</p>
              </div>
            }
          </div>

          <div class="sectors-strip">
            <span class="sectors-label">
              {{ lang() === 'ar' ? 'القطاعات المستهدفة:' : 'Deployed across:' }}
            </span>
            <ul class="sectors-list">
              @for (sector of solution().sectors; track sector.en) {
                <li>{{ t(sector) }}</li>
              }
            </ul>
          </div>
        </div>
      </section>

      <!-- Dark Navy Architectural Consultation Band -->
      @if (solution().faq?.length) {
        <section class="faq-band" [attr.aria-label]="lang() === 'ar' ? 'الأسئلة الشائعة' : 'Frequently asked questions'">
          <div class="nt-container faq-inner">
            <p class="section-eyebrow">{{ lang() === 'ar' ? 'أسئلة شائعة' : 'FAQ' }}</p>
            <h2 class="section-title">{{ lang() === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions' }}</h2>
            <div class="faq-list">
              @for (item of solution().faq; track item.question.en) {
                <details class="faq-item">
                  <summary class="faq-q">{{ t(item.question) }}</summary>
                  <p class="faq-a">{{ t(item.answer) }}</p>
                </details>
              }
            </div>
          </div>
        </section>
      }

      <section class="closing-cta">
        <div class="nt-container closing-inner">
          <div class="closing-copy">
            <p class="closing-eyebrow">
              {{ lang() === 'ar' ? 'التصميم والتوريد والتكامل' : 'DEPLOYMENT & INTEGRATION' }}
            </p>
            <h2 class="closing-title">
              @if (lang() === 'ar') {
                هل تخطط لتطبيق {{ t(solution().productCode) }} في منشأتك؟
              } @else {
                Planning a {{ t(solution().productCode) }} deployment for your facility?
              }
            </h2>
            <p class="closing-desc">
              @if (lang() === 'ar') {
                تواصل مع فريقنا الهندسي لدراسة متطلبات الموقع، وتحديد الأجهزة المناسبة، وخطة التكامل والتشغيل.
              } @else {
                Connect with our systems engineering team to scope field hardware, software integration, and phased rollout.
              }
            </p>
          </div>

          <div class="closing-actions">
            <a
              class="closing-btn"
              [routerLink]="routePath('/')"
              fragment="contact"
              [queryParams]="{
                intent: 'demo',
                topic: contactTopicId(),
                product: t(solution().productCode),
              }"
              (click)="onRequestDemo()"
            >
              <span>{{ lang() === 'ar' ? 'اطلب عرضاً تجريبياً' : 'Request a Demo' }}</span>
              <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="15" />
            </a>

            <a
              class="wa-cta"
              [href]="productWhatsAppHref()"
              target="_blank"
              rel="noopener noreferrer"
            >
              <app-nt-icon name="whatsapp" [size]="16" />
              <span>{{ lang() === 'ar' ? 'واتساب مباشر' : 'Chat on WhatsApp' }}</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Previous / Next Solution Pager -->
      <nav
        class="pager-band"
        [attr.aria-label]="lang() === 'ar' ? 'التنقل بين الحلول' : 'Adjacent Solutions'"
      >
        <div class="nt-container pager-grid">
          <a class="pager-link pager-prev" [routerLink]="routePath(prevSolution().route)">
            <span class="pager-dir">
              <app-nt-icon name="arrow-left" class="nt-dir-icon" [size]="14" />
              <span>{{ lang() === 'ar' ? 'النظام السابق' : 'Previous System' }}</span>
            </span>
            <span class="pager-name">{{ t(prevSolution().productCode) }}</span>
          </a>

          <a class="pager-link pager-next" [routerLink]="routePath(nextSolution().route)">
            <span class="pager-dir">
              <span>{{ lang() === 'ar' ? 'النظام التالي' : 'Next System' }}</span>
              <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="14" />
            </span>
            <span class="pager-name">{{ t(nextSolution().productCode) }}</span>
          </a>
        </div>
      </nav>
    </article>

    <!-- Fullscreen Lightbox -->
    @if (lightboxOpen()) {
      <div
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="t(activeShot().alt)"
        (click)="closeLightbox()"
      >
        <div class="lightbox-shell" (click)="$event.stopPropagation()">
          <div class="lightbox-bar">
            <span class="lightbox-title">
              {{ t(solution().productCode) }} — {{ formatIndex(activeShotIndex() + 1) }} / {{ formatIndex(solution().screenshots.length) }}
            </span>
            <button
              #lightboxCloseBtn
              type="button"
              class="lightbox-close"
              [attr.aria-label]="t(copy.closeFullscreen)"
              (click)="closeLightbox()"
            >
              <app-nt-icon name="close" [size]="18" />
            </button>
          </div>

          <div class="lightbox-media">
            <img
              [src]="activeShot().src"
              [alt]="t(activeShot().alt)"
              [width]="activeShot().width"
              [height]="activeShot().height"
            />
          </div>

          <div class="lightbox-footer">
            <p class="lightbox-caption">{{ t(activeShot().caption) }}</p>
            @if (solution().screenshots.length > 1) {
              <div class="lightbox-arrows">
                <button
                  type="button"
                  class="lightbox-nav-btn"
                  [attr.aria-label]="t(copy.prevScreenshot)"
                  (click)="prevShot()"
                >
                  <app-nt-icon name="arrow-left" class="nt-dir-icon" [size]="16" />
                </button>
                <button
                  type="button"
                  class="lightbox-nav-btn"
                  [attr.aria-label]="t(copy.nextScreenshot)"
                  (click)="nextShot()"
                >
                  <app-nt-icon name="arrow-right" class="nt-dir-icon" [size]="16" />
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    }
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .solution-page { padding-block-start: var(--nt-header-height); background: var(--nt-bg-main); color: var(--nt-text-primary); }
    .solution-topbar { background: var(--nt-bg-main); padding-block-start: 0.4rem; }
    .topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 54px; }
    .back-link { display: inline-flex; align-items: center; gap: 0.45rem; flex-shrink: 0; font-size: 0.84375rem; font-weight: 600; color: var(--nt-text-secondary); text-decoration: none; transition: color var(--nt-dur-fast) var(--nt-ease); }
    .back-link:hover { color: var(--nt-navy); }
    .sibling-nav, .shot-strip { display: flex; overflow-x: auto; scrollbar-width: none; }
    .sibling-nav { align-items: center; gap: 1.5rem; }
    .sibling-nav::-webkit-scrollbar, .shot-strip::-webkit-scrollbar { display: none; }
    .sibling-link { position: relative; display: inline-flex; align-items: center; min-height: 54px; flex-shrink: 0; font-size: 0.84375rem; font-weight: 500; color: var(--nt-text-secondary); text-decoration: none; white-space: nowrap; transition: color var(--nt-dur-fast) var(--nt-ease); }
    .sibling-link::after, .shot-tab::after { content: ''; position: absolute; inset-inline: 0; height: 2px; background: var(--nt-navy); transform: scaleX(0); transform-origin: left center; transition: transform var(--nt-dur-base) var(--nt-ease); }
    .sibling-link::after { inset-block-end: 0; }
    .shot-tab::after { inset-block-start: -0.5rem; }
    :host-context([dir='rtl']) .sibling-link::after, :host-context([dir='rtl']) .shot-tab::after { transform-origin: right center; }
    .sibling-link:hover, .sibling-link.is-active, .shot-tab:hover, .shot-tab.is-active { color: var(--nt-navy); font-weight: 600; }
    .sibling-link.is-active::after, .shot-tab.is-active::after { transform: scaleX(1); }

    .solution-hero { padding-block: clamp(2.75rem, 5vw, 4.5rem) clamp(2.25rem, 4vw, 3.5rem); }
    .hero-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr); gap: clamp(2rem, 5vw, 5rem); align-items: end; }
    .hero-eyebrow, .section-eyebrow, .closing-eyebrow { margin: 0 0 0.75rem; font-size: var(--nt-eyebrow-size); font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--nt-brand-red-ink); }
    .closing-eyebrow { color: var(--nt-silver-on-dark); margin-bottom: 0.65rem; }
    :host-context([dir='rtl']) :is(.hero-eyebrow, .section-eyebrow, .closing-eyebrow, .arch-phase) { letter-spacing: 0; text-transform: none; }
    .hero-title { margin: 0 0 1.1rem; font-size: clamp(2rem, 3.6vw, 3.15rem); font-weight: 800; line-height: 1.1; letter-spacing: -0.025em; color: var(--nt-navy); }
    :host-context([dir='rtl']) .hero-title { letter-spacing: 0; line-height: 1.24; }
    .hero-value { margin: 0 0 1.75rem; font-size: clamp(1rem, 1.15vw, 1.125rem); line-height: 1.68; color: var(--nt-text-secondary); max-width: 58ch; }
    .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
    .primary-cta, .wa-cta { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 46px; padding: 0.65rem 1.35rem; color: var(--nt-text-on-dark); font-size: 0.90625rem; font-weight: 600; text-decoration: none; border-radius: var(--nt-radius-sm); transition: background-color var(--nt-dur-fast) var(--nt-ease); }
    .primary-cta { background: var(--nt-navy); }
    .primary-cta:hover { background: var(--nt-brand-red); }
    .wa-cta { background: #15803d; }
    .wa-cta:hover { background: #116631; }
    .closing-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; flex-shrink: 0; }
    .secondary-cta, .inline-link { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 44px; font-size: 0.90625rem; font-weight: 600; color: var(--nt-text-primary); text-decoration: none; border-block-end: 1px solid var(--nt-border-strong); padding-block-end: 0.15rem; transition: color var(--nt-dur-fast) var(--nt-ease); }
    .secondary-cta:hover, .inline-link:hover { color: var(--nt-brand-red-ink); }

    .spec-matrix, .numbered-list, .arch-list { list-style: none; margin: 0; padding: 0; }
    .spec-matrix { display: flex; flex-direction: column; gap: 0.85rem; }
    .spec-row { display: flex; align-items: baseline; justify-content: space-between; gap: 1.25rem; }
    .spec-key { font-size: 0.8125rem; font-weight: 600; color: var(--nt-text-secondary); flex-shrink: 0; }
    .spec-val { margin: 0; font-size: 0.875rem; font-weight: 600; color: var(--nt-text-primary); text-align: end; line-height: 1.45; }

    .stage-band { padding-block: clamp(2rem, 3.5vw, 3.25rem); background: var(--nt-surface-quiet); }
    .stage-inner, .stage-figure { display: flex; flex-direction: column; }
    .stage-inner { gap: 1.15rem; }
    .stage-figure { margin: 0; gap: 0.85rem; }
    .stage-bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .stage-counter { display: inline-flex; align-items: baseline; gap: 0.35rem; font-family: var(--nt-font-en-display); font-variant-numeric: tabular-nums; font-size: 0.875rem; color: var(--nt-text-secondary); }
    .counter-current { font-weight: 700; color: var(--nt-navy); }
    .stage-controls { display: inline-flex; align-items: center; gap: 0.45rem; }
    .stage-btn, .lightbox-close, .lightbox-nav-btn { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 999px; cursor: pointer; transition: background-color var(--nt-dur-fast) var(--nt-ease), color var(--nt-dur-fast) var(--nt-ease); }
    .stage-btn { background: var(--nt-bg-main); border: 1px solid var(--nt-border); color: var(--nt-text-primary); }
    .stage-btn:hover { background: var(--nt-navy); color: var(--nt-text-on-dark); }
    .stage-frame-btn { display: block; width: 100%; padding: 0; margin: 0; border: 1px solid var(--nt-border); border-radius: var(--nt-radius-md); overflow: hidden; background: var(--nt-bg-main); cursor: zoom-in; line-height: 0; }
    .stage-img { width: 100%; height: auto; max-height: min(620px, 72vh); object-fit: contain; display: block; background: var(--nt-bg-main); }
    .stage-caption { font-size: 0.90625rem; line-height: 1.55; color: var(--nt-text-secondary); max-width: 78ch; }
    .shot-strip { align-items: stretch; gap: 1.5rem; padding-block-start: 0.5rem; border-block-start: 1px solid var(--nt-border); }
    .shot-tab { position: relative; display: inline-flex; align-items: baseline; gap: 0.5rem; flex: 0 0 auto; padding: 0.75rem 0; background: transparent; border: 0; font-size: 0.84375rem; font-weight: 500; color: var(--nt-text-secondary); cursor: pointer; white-space: nowrap; transition: color var(--nt-dur-fast) var(--nt-ease); }
    .shot-tab-num { font-family: var(--nt-font-en-display); font-variant-numeric: tabular-nums; font-size: 0.75rem; opacity: 0.65; }

    .editorial-band { padding-block: clamp(3rem, 5.5vw, 5rem); }
    .editorial-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2.5rem, 6vw, 5.5rem); align-items: start; }
    .section-title { margin: 0 0 1.75rem; font-size: clamp(1.45rem, 2.2vw, 2rem); font-weight: 800; line-height: 1.2; color: var(--nt-navy); }
    .numbered-row { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr); gap: 0.85rem; align-items: baseline; padding-block: 1.1rem; border-block-end: 1px solid var(--nt-border); }
    .row-num { font-family: var(--nt-font-en-display); font-size: 0.8125rem; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--nt-text-secondary); }
    .row-text { font-size: 0.96875rem; line-height: 1.6; color: var(--nt-text-primary); }
    .arch-step { padding-block: 1.15rem; border-block-end: 1px solid var(--nt-border); }
    .arch-phase { margin: 0 0 0.35rem; font-size: 0.78125rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--nt-text-secondary); }
    .arch-title { margin: 0 0 0.4rem; font-size: 1.0625rem; font-weight: 700; color: var(--nt-navy); }
    .arch-detail { margin: 0; font-size: 0.90625rem; line-height: 1.62; color: var(--nt-text-secondary); }

    .hardware-band { padding-block: clamp(3rem, 5vw, 4.75rem); background: var(--nt-surface-quiet); }
    .hardware-header { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 1.25rem 2rem; margin-block-end: 2rem; }
    .hardware-header .section-title { margin-block-end: 0; }
    .hardware-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); border-block-start: 1px solid var(--nt-border); }
    .hw-item { padding: 1.5rem 1.5rem 1.5rem 0; border-block-end: 1px solid var(--nt-border); display: flex; flex-direction: column; gap: 0.45rem; }
    :host-context([dir='rtl']) .hw-item { padding: 1.5rem 0 1.5rem 1.5rem; }
    .hw-code { font-family: var(--nt-font-en-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; color: var(--nt-brand-red-ink); }
    .hw-name { margin: 0; font-size: 1rem; font-weight: 700; color: var(--nt-navy); }
    .hw-role { margin: 0; font-size: 0.875rem; line-height: 1.55; color: var(--nt-text-secondary); }
    .sectors-strip { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.75rem 1.5rem; margin-block-start: 1.75rem; }
    .sectors-label { font-size: 0.8125rem; font-weight: 700; color: var(--nt-text-secondary); flex-shrink: 0; }
    .sectors-list { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem 1.5rem; list-style: none; margin: 0; padding: 0; font-size: 0.90625rem; font-weight: 600; color: var(--nt-navy); }

    .faq-band { padding-block: clamp(2.5rem, 5vw, 4rem); }
    .faq-list { display: grid; gap: 0; margin-block-start: 1.5rem; max-width: 56rem; }
    .faq-item { padding-block: 1.15rem; border-block-end: 1px solid var(--nt-border); }
    .faq-item:last-child { border-block-end: 0; }
    .faq-q { cursor: pointer; font-weight: 700; font-size: 1rem; color: var(--nt-navy); list-style-position: inside; }
    .faq-a { margin: 0.75rem 0 0; line-height: 1.7; color: var(--nt-text-secondary); font-size: 0.95rem; }
    .closing-cta { background: var(--nt-navy); color: var(--nt-text-on-dark); padding-block: clamp(3rem, 5vw, 4.5rem); }
    .closing-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2rem; }
    .closing-copy { max-width: 60ch; }
    .closing-title { margin: 0 0 0.65rem; font-size: clamp(1.5rem, 2.5vw, 2.15rem); font-weight: 800; line-height: 1.2; color: var(--nt-text-on-dark); }
    .closing-desc { margin: 0; font-size: 0.96875rem; line-height: 1.6; color: rgba(255, 255, 255, 0.78); }
    .closing-btn { display: inline-flex; align-items: center; gap: 0.55rem; min-height: 48px; padding: 0.75rem 1.65rem; background: var(--nt-bg-main); color: var(--nt-navy); font-size: 0.9375rem; font-weight: 700; text-decoration: none; border-radius: var(--nt-radius-sm); flex-shrink: 0; transition: background-color var(--nt-dur-fast) var(--nt-ease), color var(--nt-dur-fast) var(--nt-ease); }
    .closing-btn:hover { background: var(--nt-brand-red); color: var(--nt-text-on-dark); }

    .pager-band { background: var(--nt-bg-main); }
    .pager-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pager-link { display: flex; flex-direction: column; gap: 0.35rem; padding-block: 1.75rem; text-decoration: none; transition: opacity var(--nt-dur-fast) var(--nt-ease); }
    .pager-link:hover { opacity: 0.75; }
    .pager-prev { align-items: flex-start; padding-inline-end: 1.5rem; border-inline-end: 1px solid var(--nt-border); }
    .pager-next { align-items: flex-end; padding-inline-start: 1.5rem; text-align: end; }
    .pager-dir { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; font-weight: 600; color: var(--nt-text-secondary); }
    .pager-name { font-size: clamp(1.05rem, 1.5vw, 1.3rem); font-weight: 800; color: var(--nt-navy); }

    .lightbox-backdrop { position: fixed; inset: 0; z-index: 300; background: rgba(10, 25, 36, 0.92); display: flex; align-items: center; justify-content: center; padding: clamp(1rem, 3vw, 2.5rem); }
    .lightbox-shell { width: min(1240px, 100%); max-height: 92vh; display: flex; flex-direction: column; gap: 1rem; color: var(--nt-text-on-dark); }
    .lightbox-bar, .lightbox-footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .lightbox-title { font-size: 0.875rem; font-weight: 600; color: rgba(255, 255, 255, 0.82); }
    .lightbox-close, .lightbox-nav-btn { background: rgba(255, 255, 255, 0.12); border: 0; color: var(--nt-text-on-dark); }
    .lightbox-close:hover, .lightbox-nav-btn:hover { background: rgba(255, 255, 255, 0.24); }
    .lightbox-media { flex: 1 1 auto; min-height: 0; display: flex; align-items: center; justify-content: center; }
    .lightbox-media img { max-width: 100%; max-height: 72vh; width: auto; height: auto; object-fit: contain; border-radius: var(--nt-radius-sm); }
    .lightbox-caption { margin: 0; font-size: 0.90625rem; line-height: 1.5; color: rgba(255, 255, 255, 0.84); }
    .lightbox-arrows { display: inline-flex; gap: 0.5rem; flex-shrink: 0; }

    @media (max-width: 1023px) {
      .hero-grid, .editorial-grid { grid-template-columns: 1fr; gap: 2.25rem; }
    }

    @media (max-width: 767px) {
      .topbar-inner { flex-direction: column; align-items: stretch; gap: 0; padding-block: 0.5rem 0; }
      .back-link { min-height: 40px; }
      .sibling-nav { padding-inline-end: 1.5rem; -webkit-mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 2rem), transparent 100%); mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 2rem), transparent 100%); }
      :host-context([dir='rtl']) .sibling-nav { -webkit-mask-image: linear-gradient(to left, #000 0%, #000 calc(100% - 2rem), transparent 100%); mask-image: linear-gradient(to left, #000 0%, #000 calc(100% - 2rem), transparent 100%); }
      .sibling-link { min-height: 46px; }
      .spec-row { flex-direction: column; gap: 0.25rem; }
      .spec-val { text-align: start; }
      .pager-grid { grid-template-columns: 1fr; }
      .pager-prev { border-inline-end: 0; border-block-end: 1px solid var(--nt-border); padding-inline-end: 0; }
      .pager-next { align-items: flex-start; padding-inline-start: 0; text-align: start; }
      .lightbox-footer { flex-direction: column; align-items: flex-start; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolutionDetailPlaceholderComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  protected readonly lang = this.langService.lang;

  private readonly lightboxCloseBtnRef = viewChild<ElementRef<HTMLButtonElement>>('lightboxCloseBtn');
  private previousFocusedEl: HTMLElement | null = null;

  protected routePath(path: string): string {
    return this.langService.localizePath(path);
  }

  protected readonly catalog = SOLUTIONS_CATALOG;
  protected readonly copy = SOLUTIONS_SECTION_COPY;
  protected readonly activeShotIndex = signal<number>(0);
  protected readonly lightboxOpen = signal<boolean>(false);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  protected readonly solutionIndex = computed(() =>
    SOLUTIONS_CATALOG.findIndex((item) => item.slug === this.slug()),
  );

  protected readonly isFound = computed(() => this.solutionIndex() >= 0);

  protected readonly solution = computed(() => SOLUTIONS_CATALOG[Math.max(0, this.solutionIndex())]);

  protected readonly contactTopicId = computed(
    () => SOLUTION_SLUG_TO_TOPIC[this.solution().slug] ?? 'queue',
  );

  protected readonly productWhatsAppHref = computed(() => {
    const product = this.t(this.solution().productCode);
    return buildWhatsAppUrl(
      this.lang() === 'ar'
        ? `مرحباً نايلترونيكس، أرغب في طلب عرض تجريبي لنظام ${product}.`
        : `Hello Niletronix, I would like to request a demo for ${product}.`,
    );
  });

  protected onRequestDemo(): void {
    this.contactIntent.requestDemo(this.contactTopicId(), this.t(this.solution().productCode));
  }

  protected readonly prevSolution = computed(() => {
    const idx = this.solutionIndex();
    return SOLUTIONS_CATALOG[(idx - 1 + SOLUTIONS_CATALOG.length) % SOLUTIONS_CATALOG.length];
  });

  protected readonly nextSolution = computed(() => {
    const idx = this.solutionIndex();
    return SOLUTIONS_CATALOG[(idx + 1) % SOLUTIONS_CATALOG.length];
  });

  protected readonly activeShot = computed(() => {
    const shots = this.solution().screenshots;
    return shots[this.activeShotIndex()] ?? shots[0];
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.isBrowser) {
        this.document.body?.classList.remove('nt-scroll-locked');
      }
    });

    effect(() => {
      this.slug();
      this.activeShotIndex.set(0);
      this.lightboxOpen.set(false);
      if (this.isBrowser && !this.langService.isRestoringLanguageSwitchScroll()) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    });

    effect(() => {
      if (!this.isBrowser) return;
      const open = this.lightboxOpen();
      this.document.body?.classList.toggle('nt-scroll-locked', open);
      if (open) {
        queueMicrotask(() => {
          this.lightboxCloseBtnRef()?.nativeElement?.focus();
        });
      }
    });

    effect(() => {
      if (!this.isFound()) return;
      const current = this.solution();
      const currentLang = this.lang();
      const brand = currentLang === 'ar' ? 'نايلترونيكس' : 'Niletronix';
      this.langService.setPageMeta(
        `${this.t(current.title)} — ${brand}`,
        this.t(current.valueStatement),
      );
    });
  }

  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      if (this.lang() === 'ar') {
        this.prevShot();
      } else {
        this.nextShot();
      }
    } else if (event.key === 'ArrowLeft') {
      if (this.lang() === 'ar') {
        this.nextShot();
      } else {
        this.prevShot();
      }
    }
  }

  protected selectShot(idx: number): void {
    this.activeShotIndex.set(idx);
  }

  protected nextShot(): void {
    const total = this.solution().screenshots.length;
    if (total <= 1) return;
    this.activeShotIndex.update((i) => (i + 1) % total);
  }

  protected prevShot(): void {
    const total = this.solution().screenshots.length;
    if (total <= 1) return;
    this.activeShotIndex.update((i) => (i - 1 + total) % total);
  }

  protected openLightbox(): void {
    if (this.isBrowser) {
      this.previousFocusedEl = this.document.activeElement as HTMLElement | null;
    }
    this.lightboxOpen.set(true);
  }

  protected closeLightbox(): void {
    this.lightboxOpen.set(false);
    const prev = this.previousFocusedEl;
    this.previousFocusedEl = null;
    if (this.isBrowser && prev && typeof prev.focus === 'function') {
      queueMicrotask(() => prev.focus());
    }
  }

  protected formatIndex(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }
}
