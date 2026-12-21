import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../../app';
import { routes } from '../../app.routes';
import { NEWS_ARTICLES } from './data/news-articles.data';

describe('News section', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders /ar/news listing all 5 Arabic articles with clean field previews and interactive stage', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);

    await router.navigateByUrl('/ar/news');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const items = el.querySelectorAll('.news-entry');
    expect(items.length).toBe(NEWS_ARTICLES.length);
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');

    const firstLink = el.querySelector('.entry-title-link')?.getAttribute('href');
    expect(firstLink).toBe('/ar/news/what-is-queue-management-system');

    const firstPreview = el.querySelector('.preview-img.is-current') as HTMLImageElement | null;
    expect(firstPreview?.getAttribute('src')).toBe('news/images/reception-counters-cleopatra.webp');
    expect(firstPreview?.getAttribute('width')).toBe('1400');
    expect(firstPreview?.getAttribute('height')).toBe('788');
    expect(firstPreview?.getAttribute('loading')).toBe('eager');
    expect(firstPreview?.getAttribute('fetchpriority')).toBe('high');

    const newsPage = el.querySelector('.news-page');
    expect(newsPage?.getAttribute('dir')).toBe('rtl');
    expect(newsPage?.getAttribute('lang')).toBe('ar');
    expect(el.querySelector('.news-entry.is-featured')).toBeTruthy();

    // Hovering the second row updates the sticky live preview stage
    const rows = el.querySelectorAll<HTMLLIElement>('.news-row');
    rows[1].dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(rows[1].classList.contains('is-active')).toBe(true);
    expect(el.querySelector('.preview-doc-code')?.textContent?.trim()).toBe('دليل 02 / 05');
    expect(el.querySelector('.preview-read-btn')?.getAttribute('href')).toBe(
      '/ar/news/queue-system-components',
    );

    // Next / Prev controls step through articles cleanly
    const nextBtn = el.querySelector<HTMLButtonElement>('.preview-next-btn');
    const prevBtn = el.querySelector<HTMLButtonElement>('.preview-prev-btn');
    expect(nextBtn).toBeTruthy();
    expect(prevBtn).toBeTruthy();

    nextBtn!.click();
    fixture.detectChanges();
    expect(el.querySelector('.preview-doc-code')?.textContent?.trim()).toBe('دليل 03 / 05');
    expect(el.querySelector('.slider-counter')?.textContent?.trim()).toBe('03 / 05');

    prevBtn!.click();
    fixture.detectChanges();
    expect(el.querySelector('.preview-doc-code')?.textContent?.trim()).toBe('دليل 02 / 05');
  });

  it('renders /news in English LTR and supports category filtering and reset', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);

    await router.navigateByUrl('/news');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const newsPage = el.querySelector('.news-page');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(newsPage?.getAttribute('dir')).toBe('ltr');
    expect(newsPage?.getAttribute('lang')).toBe('en');

    const tabs = Array.from(el.querySelectorAll<HTMLButtonElement>('.filter-tab'));
    expect(tabs.length).toBe(NEWS_ARTICLES.length + 1);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    // Click a specific category tab (Healthcare & Clinics)
    const healthcareTab = tabs.find((btn) => btn.textContent?.includes('Healthcare & Clinics'));
    expect(healthcareTab).toBeTruthy();
    healthcareTab!.click();
    fixture.detectChanges();

    expect(el.querySelectorAll('.news-entry').length).toBe(1);
    expect(el.querySelector('.entry-title-link')?.getAttribute('href')).toBe(
      '/news/hospital-queue-system',
    );
    expect(el.querySelector('.news-entry.is-featured')).toBeNull();

    // Reset filter
    const resetBtn = el.querySelector<HTMLButtonElement>('.filter-reset-btn');
    expect(resetBtn).toBeTruthy();
    resetBtn!.click();
    fixture.detectChanges();

    expect(el.querySelectorAll('.news-entry').length).toBe(NEWS_ARTICLES.length);
  });

  it('renders /ar/news/:slug with exact SEO meta, og:image, Article JSON-LD, and CTAs', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);

    await router.navigateByUrl('/ar/news/hospital-queue-system');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe(
      'نظام انتظار المستشفيات واستدعاء المرضى للعيادات',
    );
    expect(el.querySelectorAll('h2.section-heading').length).toBe(6);
    expect(el.querySelectorAll('.article-img').length).toBe(7);

    expect(document.title).toBe(
      'نظام انتظار للمستشفيات ونظام استدعاء المرضى للعيادات | نايلترونيكس',
    );

    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
    expect(canonical).toBe('https://www.niletronix.com/ar/news/hospital-queue-system');

    const ogImage = document.head
      .querySelector('meta[property="og:image"]')
      ?.getAttribute('content');
    expect(ogImage).toBe('https://www.niletronix.com/news/covers/hospital-queue-system-ar.jpg');

    const schemaEl = document.head.querySelector('script[data-nt-schema="article"]');
    expect(schemaEl).toBeTruthy();
    const schema = JSON.parse(schemaEl?.textContent || '{}');
    expect(schema['@type']).toBe('Article');
    expect(schema.inLanguage).toBe('ar');
    expect(schema.image).toBe('https://www.niletronix.com/news/covers/hospital-queue-system-ar.jpg');

    const qcontrolHref = el.querySelector('.inline-qcontrol-link')?.getAttribute('href');
    expect(qcontrolHref).toBe('/ar/solutions/queue-management');

    const articlePage = el.querySelector('.article-page');
    expect(articlePage?.getAttribute('dir')).toBe('rtl');
    expect(articlePage?.getAttribute('lang')).toBe('ar');
    expect(el.querySelectorAll('.toc-item').length).toBe(6);

    // Toggle mobile TOC and open/close image lightbox
    const mobileTocBtn = el.querySelector<HTMLButtonElement>('.mobile-toc-toggle');
    expect(mobileTocBtn?.getAttribute('aria-expanded')).toBe('false');
    mobileTocBtn?.click();
    fixture.detectChanges();
    expect(mobileTocBtn?.getAttribute('aria-expanded')).toBe('true');

    const firstZoomBtn = el.querySelector<HTMLButtonElement>('.figure-zoom-btn');
    expect(firstZoomBtn).toBeTruthy();
    firstZoomBtn!.click();
    fixture.detectChanges();
    expect(el.querySelector('.lightbox-backdrop')).toBeTruthy();
    expect(el.querySelectorAll('.article-img').length).toBe(7);

    const closeBtn = el.querySelector<HTMLButtonElement>('.lightbox-bar .lightbox-icon-btn');
    closeBtn?.click();
    fixture.detectChanges();
    expect(el.querySelector('.lightbox-backdrop')).toBeNull();

    // Navigate away and verify Article JSON-LD is cleaned up
    await router.navigateByUrl('/news');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.head.querySelector('script[data-nt-schema="article"]')).toBeNull();
  });

  it('renders English article /news/how-to-choose-queue-system with FAQ h3 headings', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);

    await router.navigateByUrl('/news/how-to-choose-queue-system');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(document.documentElement.lang).toBe('en');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe(
      'How to choose the right queue system for your organisation',
    );
    expect(el.querySelectorAll('h3.faq-question').length).toBe(3);

    const ogImage = document.head
      .querySelector('meta[property="og:image"]')
      ?.getAttribute('content');
    expect(ogImage).toBe(
      'https://www.niletronix.com/news/covers/how-to-choose-queue-system-en.jpg',
    );
  });
});
