import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RoutesRecognized } from '@angular/router';
import { filter } from 'rxjs';

const SITE_ORIGIN = 'https://www.niletronix.com';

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
    eyebrow: 'QUEUE MANAGEMENT · SMART PARKING · SECURITY & LOW CURRENT',
    headlineLine1: 'Queue Management &',
    headlineAccent: 'Smart Parking',
    headlineLine2End: 'Systems.',
    description:
      'Queue management systems, self-service ticket kiosks, smart parking and AI security — integrated software and hardware engineered in Egypt for hospitals, banks and high-traffic facilities.',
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
    name: 'نايل ترونكس',
    tagline: 'التكنولوجيا والحلول وتكامل الأنظمة',
    homeAriaLabel: 'نايل ترونكس — الصفحة الرئيسية',
  },
  nav: {
    primaryAriaLabel: 'التنقل الرئيسي',
    mobileAriaLabel: 'قائمة التنقل للجوال',
    home: 'الرئيسية',
    solutions: 'الحلول',
    industries: 'القطاعات',
    projects: 'الأجهزة',
    about: 'عملاؤنا',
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
    regionLabel: 'نبذة عن حلول نايل ترونكس المؤسسية',
    eyebrow: 'أنظمة إدارة الطوابير · المواقف الذكية · الأمن والتيار الخفيف',
    headlineLine1: 'أنظمة إدارة الطوابير',
    headlineAccent: 'والمواقف الذكية',
    headlineLine2End: 'والأمن.',
    description:
      'أنظمة إدارة الطوابير واستدعاء العملاء، وكيوسك الخدمة الذاتية لإصدار التذاكر، والمواقف الذكية، والأمن بالذكاء الاصطناعي — برمجيات وأجهزة متكاملة من مصر للمستشفيات والبنوك والمنشآت عالية الكثافة.',
    primaryCta: 'استكشف الحلول',
    secondaryCta: 'استعرض الأجهزة',
    imageAlt:
      'صالة خدمة في مستشفى أو بنك مجهزة بنظام إدارة الطوابير من نايل ترونكس: كيوسك خدمة ذاتية لإصدار التذاكر وشاشة رقمية لاستدعاء العملاء ومكاتب استقبال منظمة.',
    indicatorsLabel: 'القدرات المتكاملة الأساسية',
    indicators: [
      { id: 'software', line1: 'الحلول', line2: 'البرمجية' },
      { id: 'hardware', line1: 'الأجهزة', line2: 'والمعدات' },
      { id: 'integration', line1: 'تكامل', line2: 'الأنظمة' },
    ],
  },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router, { optional: true });

  private readonly currentUrl = signal<string>(this.resolveInitialUrl());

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
      this.syncHeadLinks(basePath, currentLang);

      if (!basePath.startsWith('/solutions/') && basePath !== '/privacy' && basePath !== '/terms') {
        this.document.title =
          currentLang === 'ar'
            ? 'نايل ترونكس | أنظمة إدارة الطوابير والمواقف والأمن في مصر'
            : 'Niletronix | Queue, Parking & Security Systems in Egypt';
        this.meta.updateTag({
          name: 'description',
          content:
            currentLang === 'ar'
              ? 'أنظمة إدارة الطوابير واستدعاء العملاء، وكيوسك إصدار التذاكر، وإدارة المواقف NPark، والأمن بالذكاء الاصطناعي والتيار الخفيف للمستشفيات والبنوك في مصر.'
              : 'Queue management systems, ticket kiosks, NPark parking management, AI security and low current solutions for hospitals, banks and facilities in Egypt.',
        });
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

    void this.router.navigateByUrl(nextUrl);
  }

  private resolveInitialUrl(): string {
    if (this.router?.url && this.router.url !== '/') {
      return this.router.url;
    }
    return this.document.location?.pathname || '/';
  }

  private syncFromUrl(url: string): void {
    this.currentUrl.set(url);
    const detected = LanguageService.detectLangFromUrl(url);
    if (detected !== this.lang()) {
      this.lang.set(detected);
    }
  }

  private syncHeadLinks(basePath: string, currentLang: SupportedLang): void {
    const head = this.document.head;
    if (!head) return;

    const enUrl = `${SITE_ORIGIN}${basePath === '/' ? '/' : basePath}`;
    const arUrl = `${SITE_ORIGIN}${basePath === '/' ? '/ar' : `/ar${basePath}`}`;
    const canonicalUrl = currentLang === 'ar' ? arUrl : enUrl;

    this.upsertHeadLink(head, 'link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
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
