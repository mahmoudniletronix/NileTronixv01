import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { findNewsArticleBySlug } from './features/news/data/news-articles.data';
import { SOLUTIONS_CATALOG } from './features/solutions/data/solutions.data';

const resolveNewsTitle =
  (lang: 'en' | 'ar'): ResolveFn<string> =>
  (route: ActivatedRouteSnapshot) => {
    const slug = route.paramMap.get('slug') ?? '';
    const article = findNewsArticleBySlug(slug);
    if (!article) {
      return lang === 'ar' ? 'الصفحة غير موجودة — نايلترونيكس' : 'Page Not Found — Niletronix';
    }
    return lang === 'ar' ? article.seoTitle.ar : article.seoTitle.en;
  };

const resolveSolutionTitle =
  (lang: 'en' | 'ar'): ResolveFn<string> =>
  (route: ActivatedRouteSnapshot) => {
    const slug = route.paramMap.get('slug') ?? '';
    const solution = SOLUTIONS_CATALOG.find((item) => item.slug === slug);
    if (!solution) {
      return lang === 'ar' ? 'الصفحة غير موجودة — نايلترونيكس' : 'Page Not Found — Niletronix';
    }
    return lang === 'ar'
      ? `${solution.title.ar} — نايلترونيكس`
      : `${solution.title.en} — Niletronix`;
  };

const loadHomeComponent = () =>
  import('./features/home/home.component').then((m) => m.HomeComponent);

const loadSolutionDetailComponent = () =>
  import('./features/solutions/pages/solution-detail-placeholder/solution-detail-placeholder.component').then(
    (m) => m.SolutionDetailPlaceholderComponent,
  );

const loadLegalPageComponent = () =>
  import('./features/legal/legal-page.component').then((m) => m.LegalPageComponent);

const loadNewsListComponent = () =>
  import('./features/news/pages/news-list/news-list.component').then((m) => m.NewsListComponent);

const loadNewsArticleComponent = () =>
  import('./features/news/pages/news-article/news-article.component').then(
    (m) => m.NewsArticleComponent,
  );

const loadNotFoundComponent = () =>
  import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent);

export const routes: Routes = [
  {
    path: '',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Niletronix | Queue Management, Nurse Call & Intelligent Parking Systems In Egypt',
  },
  {
    path: 'solutions',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Our Solutions — Niletronix',
  },
  {
    path: 'solutions/:slug',
    loadComponent: loadSolutionDetailComponent,
    data: { lang: 'en' },
    title: resolveSolutionTitle('en'),
  },
  {
    path: 'industries',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Industries — Niletronix',
  },
  {
    path: 'projects',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Hardware & Systems — Niletronix',
  },
  {
    path: 'about',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Clients & Partners — Niletronix',
  },
  {
    path: 'contact',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Contact — Niletronix',
  },
  {
    path: 'consultation',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Request a Consultation — Niletronix',
  },
  {
    path: 'news',
    loadComponent: loadNewsListComponent,
    data: { lang: 'en' },
    title: 'News & Guides — Queue Management Systems | Niletronix',
  },
  {
    path: 'news/:slug',
    loadComponent: loadNewsArticleComponent,
    data: { lang: 'en' },
    title: resolveNewsTitle('en'),
  },
  {
    path: 'privacy',
    loadComponent: loadLegalPageComponent,
    data: { doc: 'privacy', lang: 'en' },
    title: 'Privacy Policy — Niletronix',
  },
  {
    path: 'terms',
    loadComponent: loadLegalPageComponent,
    data: { doc: 'terms', lang: 'en' },
    title: 'Terms of Service — Niletronix',
  },
  {
    path: '404',
    loadComponent: loadNotFoundComponent,
    data: { lang: 'en' },
    title: 'Page Not Found — Niletronix',
  },
  {
    path: 'ar',
    data: { lang: 'ar' },
    children: [
      {
        path: '',
        loadComponent: loadHomeComponent,
        title: 'نايلترونيكس | أنظمة الطوابير واستدعاء المرضى والتمريض والمواقف الذكية في مصر',
      },
      {
        path: 'solutions',
        loadComponent: loadHomeComponent,
        title: 'حلولنا البرمجية — نايلترونيكس',
      },
      {
        path: 'solutions/:slug',
        loadComponent: loadSolutionDetailComponent,
        title: resolveSolutionTitle('ar'),
      },
      {
        path: 'industries',
        loadComponent: loadHomeComponent,
        title: 'القطاعات التي نخدمها — نايلترونيكس',
      },
      {
        path: 'projects',
        loadComponent: loadHomeComponent,
        title: 'الأجهزة والأنظمة — نايلترونيكس',
      },
      {
        path: 'about',
        loadComponent: loadHomeComponent,
        title: 'عملاؤنا — نايلترونيكس',
      },
      {
        path: 'contact',
        loadComponent: loadHomeComponent,
        title: 'تواصل معنا — نايلترونيكس',
      },
      {
        path: 'consultation',
        loadComponent: loadHomeComponent,
        title: 'اطلب استشارة — نايلترونيكس',
      },
      {
        path: 'news',
        loadComponent: loadNewsListComponent,
        title: 'الأخبار والمقالات — أنظمة إدارة الطوابير | نايلترونيكس',
      },
      {
        path: 'news/:slug',
        loadComponent: loadNewsArticleComponent,
        title: resolveNewsTitle('ar'),
      },
      {
        path: 'privacy',
        loadComponent: loadLegalPageComponent,
        data: { doc: 'privacy' },
        title: 'سياسة الخصوصية — نايلترونيكس',
      },
      {
        path: 'terms',
        loadComponent: loadLegalPageComponent,
        data: { doc: 'terms' },
        title: 'الشروط والأحكام — نايلترونيكس',
      },
      {
        path: '404',
        loadComponent: loadNotFoundComponent,
        title: 'الصفحة غير موجودة — نايلترونيكس',
      },
      {
        path: '**',
        loadComponent: loadNotFoundComponent,
        title: 'الصفحة غير موجودة — نايلترونيكس',
      },
    ],
  },
  {
    path: '**',
    loadComponent: loadNotFoundComponent,
    title: 'Page Not Found — Niletronix',
  },
];
