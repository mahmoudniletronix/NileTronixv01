import { Routes } from '@angular/router';

const loadHomeComponent = () =>
  import('./features/home/home.component').then((m) => m.HomeComponent);

const loadSolutionDetailComponent = () =>
  import('./features/solutions/pages/solution-detail-placeholder/solution-detail-placeholder.component').then(
    (m) => m.SolutionDetailPlaceholderComponent,
  );

const loadLegalPageComponent = () =>
  import('./features/legal/legal-page.component').then((m) => m.LegalPageComponent);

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
    title: 'Enterprise Solution — Niletronix',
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
    title: 'Projects — Niletronix',
  },
  {
    path: 'about',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'About Us — Niletronix',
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
        title: 'الحلول المؤسسية — نايلترونيكس',
      },
      {
        path: 'industries',
        loadComponent: loadHomeComponent,
        title: 'القطاعات التي نخدمها — نايلترونيكس',
      },
      {
        path: 'projects',
        loadComponent: loadHomeComponent,
        title: 'الأجهزة والأنظمة الميدانية — نايلترونيكس',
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
    ],
  },
  {
    path: '**',
    loadComponent: loadNotFoundComponent,
    title: 'Page Not Found — Niletronix',
  },
];
