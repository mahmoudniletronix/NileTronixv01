import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RoutesRecognized } from '@angular/router';
import { filter } from 'rxjs';
import { NEWS_ARTICLES, NEWS_LIST_META } from '../../features/news/data/news-articles.data';

const SITE_ORIGIN = 'https://www.niletronix.com';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/og-niletronix.jpg`;

/**
 * Routes that render the home page and only scroll to a section.
 * They share the home content, so their canonical URL points to the home page
 * to avoid duplicate pages in Google.
 */
const HOME_SECTION_ALIASES = new Set([
  '/solutions',
  '/industries',
  '/projects',
  '/about',
  '/contact',
  '/consultation',
]);

const HOME_META = {
  en: {
    title: 'Niletronix | Queue Management, Nurse Call & Intelligent Parking Systems In Egypt',
    description:
      'Niletronix delivers integrated technology solutions for hospitals and banks in Egypt, including QControl queue management, patient calling, NCare nurse call, self-service kiosks, NPark parking guidance and low current systems.',
  },
  ar: {
    title: 'نايلترونيكس | أنظمة الطوابير واستدعاء المرضى والتمريض والمواقف الذكية في مصر',
    description:
      'تقدم نايلترونيكس حلولًا تكنولوجية متكاملة للمستشفيات والبنوك في مصر، تشمل نظام QControl لإدارة الطوابير، واستدعاء المرضى، ونظام NCare لاستدعاء التمريض، وأجهزة كيوسك الخدمة الذاتية، ونظام NPark لتوجيه السيارات في المواقف، وأنظمة التيار الخفيف.',
  },
} as const;

const LEGAL_META = {
  '/privacy': {
    en: {
      title: 'Privacy Policy — Niletronix',
      description: 'How Niletronix For Advanced Solutions handles information submitted through this website.',
    },
    ar: {
      title: 'سياسة الخصوصية — نايلترونيكس',
      description: 'كيف تتعامل نايلترونيكس للحلول المتقدمة مع البيانات المرسلة من خلال هذا الموقع.',
    },
  },
  '/terms': {
    en: {
      title: 'Terms of Service — Niletronix',
      description: 'Terms of use for the Niletronix For Advanced Solutions website.',
    },
    ar: {
      title: 'الشروط والأحكام — نايلترونيكس',
      description: 'شروط استخدام موقع نايلترونيكس للحلول المتقدمة.',
    },
  },
} as const;

const NOT_FOUND_META = {
  en: {
    title: 'Page Not Found — Niletronix',
    description: 'The requested page is unavailable or has moved on Niletronix.',
  },
  ar: {
    title: 'الصفحة غير موجودة — نايلترونيكس',
    description: 'الرابط المطلوب غير متاح أو تم نقله على موقع نايلترونيكس.',
  },
} as const;

export type SupportedLang = 'en' | 'ar';

export interface SolutionMenuItem {
  readonly id: string;
  readonly route: string;
  readonly title: string;
  readonly summary: string;
}

export interface HeroIndicatorItem {
  readonly id: 'software' | 'hardware' | 'integration';
  readonly line1: string;
  readonly line2: string;
}

export interface SiteContent {
  readonly skipToContent: string;
  readonly brand: {
    readonly name: string;
    readonly tagline: string;
    readonly homeAriaLabel: string;
  };
  readonly nav: {
    readonly primaryAriaLabel: string;
    readonly mobileAriaLabel: string;
    readonly home: string;
    readonly solutions: string;
    readonly industries: string;
    readonly projects: string;
    readonly about: string;
    readonly news: string;
    readonly contact: string;
    readonly consultationCta: string;
    readonly languageSwitchLabel: string;
    readonly languageCode: string;
    readonly openMenuLabel: string;
    readonly closeMenuLabel: string;
    readonly megaMenuHeading: string;
    readonly megaMenuSubheading: string;
    readonly viewAllSolutions: string;
    readonly solutionsList: readonly SolutionMenuItem[];
  };
  readonly hero: {
    readonly regionLabel: string;
    readonly eyebrow: string;
    readonly headlineLine1: string;
    readonly headlineAccent: string;
    readonly headlineLine2End: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly imageAlt: string;
    readonly indicatorsLabel: string;
    readonly indicators: readonly HeroIndicatorItem[];
  };
}

const CONTENT_EN: SiteContent = {
  skipToContent: 'Skip to main content',
  brand: {
    name: 'Niletronix',
    tagline: 'Technology, Solutions & Systems Integration',
    homeAriaLabel: 'Niletronix — Home',
  },
  nav: {
    primaryAriaLabel: 'Primary navigation',
    mobileAriaLabel: 'Mobile navigation',
    home: 'Home',
    solutions: 'Solutions',
    industries: 'Industries',
    projects: 'Hardware',
    about: 'Clients',
    news: 'News',
    contact: 'Contact',
    consultationCta: 'Request a Consultation',
    languageSwitchLabel: 'Switch language to Arabic',
    languageCode: 'EN',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    megaMenuHeading: 'Enterprise Solutions',
    megaMenuSubheading:
      'Integrated hardware, software, and infrastructure tailored for high-traffic facilities.',
    viewAllSolutions: 'Explore All Solutions',
    solutionsList: [
      {
        id: 'queue',
        route: '/solutions/queue-management',
        title: 'Queue Management (Q-Control)',
        summary: 'Self-service ticketing kiosks, digital signage, and real-time service flow.',
      },
      {
        id: 'parking',
        route: '/solutions/parking-management',
        title: 'Parking Management (NPark)',
        summary: 'Automated access control, ticketing, tariffs, and smart parking operations.',
      },
      {
        id: 'feedback',
        route: '/solutions/customer-feedback',
        title: 'Customer Feedback & Survey Platform',
        summary: 'Instant point-of-service sentiment capture and actionable executive analytics.',
      },
      {
        id: 'traffic',
        route: '/solutions/traffic-management',
        title: 'Traffic Signal & Corridor Control',
        summary:
          'Bilingual traffic controller panels, intersection monitoring, and signal templates.',
      },
      {
        id: 'security',
        route: '/solutions/security-low-current',
        title: 'AI Vision, Security & Low Current',
        summary: 'Camera analytics, floor polygon zone mapping, alerts, and low-current systems.',
      },
    ],
  },
  hero: {
    regionLabel: 'Niletronix Enterprise Technology Overview',
    eyebrow: 'Niletronix',
    headlineLine1: 'Integrated Smart Systems for',
    headlineAccent: 'Hospitals, Banks & Enterprises',
    headlineLine2End: '',
    description:
      'Queue Management\u00A0· Customer & Patient Calling\u00A0· Nurse\u00A0Call\u00A0· Smart Parking\u00A0· Self-Service Kiosks\u00A0· Intelligent Security',
    primaryCta: 'Explore Solutions',
    secondaryCta: 'Explore Hardware',
    imageAlt:
      'Hospital and bank service lobby with a Niletronix queue management system: self-service ticket kiosk, overhead digital queue display and organized service counters.',
    indicatorsLabel: 'Core integrated capabilities',
    indicators: [
      { id: 'software', line1: 'Software', line2: 'Solutions' },
      { id: 'hardware', line1: 'Hardware', line2: '& Devices' },
      { id: 'integration', line1: 'Systems', line2: 'Integration' },
    ],
  },
};

const CONTENT_AR: SiteContent = {
  skipToContent: 'الانتقال إلى المحتوى الرئيسي',
  brand: {
    name: 'نايلترونيكس',
    tagline: 'التكنولوجيا والحلول وتكامل الأنظمة',
    homeAriaLabel: 'نايلترونيكس — الصفحة الرئيسية',
  },
  nav: {
    primaryAriaLabel: 'التنقل الرئيسي',
    mobileAriaLabel: 'قائمة التنقل للجوال',
    home: 'الرئيسية',
    solutions: 'الحلول',
    industries: 'القطاعات',
    projects: 'الأجهزة',
    about: 'عملاؤنا',
    news: 'الأخبار',
    contact: 'تواصل معنا',
    consultationCta: 'اطلب استشارة',
    languageSwitchLabel: 'التبديل إلى اللغة الإنجليزية',
    languageCode: 'AR',
    openMenuLabel: 'فتح قائمة التنقل',
    closeMenuLabel: 'إغلاق قائمة التنقل',
    megaMenuHeading: 'الحلول المؤسسية',
    megaMenuSubheading: 'أجهزة وبرمجيات وبنية تحتية متكاملة مصممة للمنشآت عالية الكثافة التشغيلية.',
    viewAllSolutions: 'استكشف جميع الحلول',
    solutionsList: [
      {
        id: 'queue',
        route: '/ar/solutions/queue-management',
        title: 'أنظمة إدارة الانتظار (Q-Control)',
        summary: 'أجهزة كيوسك حجز التذاكر الذاتية، وشاشات العرض الرقمية، وتنظيم تدفق العملاء.',
      },
      {
        id: 'parking',
        route: '/ar/solutions/parking-management',
        title: 'أنظمة إدارة المواقف (NPark)',
        summary: 'التحكم الآلي في الدخول والخروج والتعريفات وإدارة مواقف السيارات الذكية.',
      },
      {
        id: 'feedback',
        route: '/ar/solutions/customer-feedback',
        title: 'منصة قياس رضا العملاء والاستبيانات',
        summary: 'جمع آراء المستفيدين فورياً وتحليلات دقيقة لدعم قرارات الإدارة.',
      },
      {
        id: 'traffic',
        route: '/ar/solutions/traffic-management',
        title: 'أنظمة التحكم في الإشارات والمرور',
        summary: 'لوحات تحكم ثنائية اللغة لإشارات المرور ومراقبة التقاطعات والمسارات.',
      },
      {
        id: 'security',
        route: '/ar/solutions/security-low-current',
        title: 'الرؤية الذكية والأمن والتيار الخفيف',
        summary: 'تحليلات الكاميرات، وتخطيط مناطق الطوابق، والتنبيهات الأمنية الذكية.',
      },
    ],
  },
  hero: {
    regionLabel: 'نبذة عن حلول نايلترونيكس المؤسسية',
    eyebrow: 'نايلترونيكس',
    headlineLine1: 'أنظمة ذكية متكاملة',
    headlineAccent: 'للمستشفيات والبنوك والمؤسسات',
    headlineLine2End: '',
    description:
      'إدارة الطوابير\u00A0· استدعاء العملاء والمرضى\u00A0· استدعاء التمريض\u00A0· المواقف الذكية\u00A0· أجهزة الخدمة الذاتية\u00A0· الأمن الذكي',
    primaryCta: 'استكشف الحلول',
    secondaryCta: 'استعرض الأجهزة',
    imageAlt:
      'صالة خدمة في مستشفى أو بنك مجهزة بنظام إدارة الطوابير من نايلترونيكس: كيوسك خدمة ذاتية لإصدار التذاكر وشاشة رقمية لاستدعاء العملاء ومكاتب استقبال منظمة.',
    indicatorsLabel: 'القدرات المتكاملة الأساسية',
    indicators: [
      { id: 'software', line1: 'الحلول', line2: 'البرمجية' },
      { id: 'hardware', line1: 'الأجهزة', line2: 'والمعدات' },
      { id: 'integration', line1: 'تكامل', line2: 'الأنظمة' },
    ],
  },
};

const VALID_SOLUTION_PATHS = new Set(CONTENT_EN.nav.solutionsList.map((item) => item.route));
const VALID_NEWS_ARTICLE_PATHS = new Set(NEWS_ARTICLES.map((article) => `/news/${article.slug}`));

export interface PageMetaOptions {
  readonly ogType?: 'website' | 'article';
  readonly ogImage?: string;
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router, { optional: true });

  private readonly currentUrl = signal<string>(this.resolveInitialUrl());
  private pendingLanguageSwitchScrollY: number | null = null;

  readonly lang = signal<SupportedLang>(LanguageService.detectLangFromUrl(this.currentUrl()));
  readonly dir = computed<'ltr' | 'rtl'>(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly content = computed<SiteContent>(() => (this.lang() === 'ar' ? CONTENT_AR : CONTENT_EN));

  static detectLangFromUrl(url: string): SupportedLang {
    const cleanPath = (url.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    return cleanPath === '/ar' || cleanPath.startsWith('/ar/') ? 'ar' : 'en';
  }

  static stripLangPrefix(path: string): string {
    const cleanPath = (path.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    if (cleanPath === '/ar') return '/';
    if (cleanPath.startsWith('/ar/')) return cleanPath.slice(3) || '/';
    return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  }

  constructor() {
    this.router?.events
      .pipe(
        filter(
          (event): event is RoutesRecognized | NavigationEnd =>
            event instanceof RoutesRecognized || event instanceof NavigationEnd,
        ),
      )
      .subscribe((event) => {
        this.syncFromUrl(event.urlAfterRedirects);
      });

    effect(() => {
      const currentLang = this.lang();
      const currentDir = this.dir();
      const activeUrl = this.currentUrl();
      const htmlEl = this.document.documentElement;
      if (htmlEl) {
        htmlEl.lang = currentLang;
        htmlEl.dir = currentDir;
      }

      const basePath = LanguageService.stripLangPrefix(activeUrl);
      const isKnownRoute =
        basePath === '/' ||
        HOME_SECTION_ALIASES.has(basePath) ||
        basePath === '/privacy' ||
        basePath === '/terms' ||
        basePath === '/news' ||
        VALID_SOLUTION_PATHS.has(basePath) ||
        VALID_NEWS_ARTICLE_PATHS.has(basePath);

      if (!isKnownRoute) {
        this.clearHeadLinks();
        this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
        const notFound = NOT_FOUND_META[currentLang];
        this.setPageMeta(notFound.title, notFound.description);
        return;
      }

      this.meta.updateTag({ name: 'robots', content: 'index, follow' });
      this.syncHeadLinks(basePath, currentLang);

      if (basePath === '/privacy' || basePath === '/terms') {
        const legal = LEGAL_META[basePath][currentLang];
        this.setPageMeta(legal.title, legal.description);
      } else if (basePath === '/news') {
        const newsList = NEWS_LIST_META[currentLang];
        this.setPageMeta(newsList.title, newsList.description);
      } else if (!VALID_SOLUTION_PATHS.has(basePath) && !VALID_NEWS_ARTICLE_PATHS.has(basePath)) {
        const home = HOME_META[currentLang];
        this.setPageMeta(home.title, home.description);
      }
    });
  }

  localizePath(path: string, targetLang: SupportedLang = this.lang()): string {
    const base = LanguageService.stripLangPrefix(path);
    if (targetLang === 'ar') {
      return base === '/' ? '/ar' : `/ar${base}`;
    }
    return base;
  }

  toggleLanguage(): void {
    this.setLanguage(this.lang() === 'en' ? 'ar' : 'en');
  }

  setLanguage(targetLang: SupportedLang): void {
    this.lang.set(targetLang);

    if (!this.router || this.router.config.length === 0) return;

    const currentFullUrl = this.router.url || this.currentUrl();
    const currentUrlLang = LanguageService.detectLangFromUrl(currentFullUrl);
    if (currentUrlLang === targetLang) return;

    const match = currentFullUrl.match(/^([^?#]*)(.*)$/);
    const pathname = match?.[1] || '/';
    const suffix = match?.[2] || '';
    const nextUrl = `${this.localizePath(pathname, targetLang)}${suffix}`;

    const win = this.document.defaultView;
    const savedScrollY = win ? win.scrollY : null;
    this.pendingLanguageSwitchScrollY = savedScrollY;

    void this.router.navigateByUrl(nextUrl).then(() => {
      if (win && savedScrollY !== null && savedScrollY > 0) {
        const restore = () => win.scrollTo({ top: savedScrollY, behavior: 'auto' });
        restore();
        win.requestAnimationFrame(() => {
          restore();
          this.pendingLanguageSwitchScrollY = null;
        });
      } else {
        this.pendingLanguageSwitchScrollY = null;
      }
    });
  }

  isRestoringLanguageSwitchScroll(): boolean {
    return this.pendingLanguageSwitchScrollY !== null;
  }

  private resolveInitialUrl(): string {
    if (this.router?.url && this.router.url !== '/') {
      return this.router.url;
    }
    const rawPathname = this.document.location?.pathname || '/';
    return this.stripBaseHref(rawPathname);
  }

  private stripBaseHref(pathname: string): string {
    const baseHrefAttr = this.document.querySelector('base')?.getAttribute('href') || '/';
    let basePath = '/';
    try {
      basePath = new URL(baseHrefAttr, this.document.location?.origin || SITE_ORIGIN).pathname;
    } catch {
      basePath = baseHrefAttr;
    }
    const normalizedBase = basePath.replace(/\/+$/, '');
    if (normalizedBase && normalizedBase !== '/' && pathname.startsWith(normalizedBase)) {
      const remainder = pathname.slice(normalizedBase.length);
      return remainder.startsWith('/') ? remainder : `/${remainder}`;
    }
    return pathname;
  }

  private syncFromUrl(url: string): void {
    this.currentUrl.set(url);
    const detected = LanguageService.detectLangFromUrl(url);
    if (detected !== this.lang()) {
      this.lang.set(detected);
    }
  }

  /** Sets the page title, meta description and the matching Open Graph / Twitter tags. */
  setPageMeta(title: string, description: string, options?: PageMetaOptions): void {
    const ogType = options?.ogType ?? 'website';
    const ogImage = options?.ogImage ?? DEFAULT_OG_IMAGE;

    this.document.title = title;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: ogType });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: ogImage });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: ogImage });
  }

  private syncHeadLinks(rawBasePath: string, currentLang: SupportedLang): void {
    const head = this.document.head;
    if (!head) return;

    const basePath = HOME_SECTION_ALIASES.has(rawBasePath) ? '/' : rawBasePath;

    const enUrl = `${SITE_ORIGIN}${basePath === '/' ? '/' : basePath}`;
    const arUrl = `${SITE_ORIGIN}${basePath === '/' ? '/ar' : `/ar${basePath}`}`;
    const canonicalUrl = currentLang === 'ar' ? arUrl : enUrl;

    this.upsertHeadLink(head, 'link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:locale', content: currentLang === 'ar' ? 'ar_EG' : 'en_US' });
    this.meta.updateTag({
      property: 'og:locale:alternate',
      content: currentLang === 'ar' ? 'en_US' : 'ar_EG',
    });
    this.upsertHeadLink(head, 'link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: enUrl,
    });
    this.upsertHeadLink(head, 'link[rel="alternate"][hreflang="ar"]', {
      rel: 'alternate',
      hreflang: 'ar',
      href: arUrl,
    });
    this.upsertHeadLink(head, 'link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: enUrl,
    });
  }

  private clearHeadLinks(): void {
    const head = this.document.head;
    if (!head) return;

    head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());
    this.meta.removeTag('property="og:url"');
  }

  private upsertHeadLink(
    head: HTMLHeadElement,
    selector: string,
    attrs: Record<string, string>,
  ): void {
    let link = head.querySelector(selector) as HTMLLinkElement | null;
    if (!link) {
      link = this.document.createElement('link');
      head.appendChild(link);
    }
    for (const [key, value] of Object.entries(attrs)) {
      link.setAttribute(key, value);
    }
  }
}
