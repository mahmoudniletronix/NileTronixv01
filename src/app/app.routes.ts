import { Routes } from '@angular/router';

const loadHomeComponent = () =>
  import('./features/home/home.component').then((m) => m.HomeComponent);

const loadSolutionDetailComponent = () =>
  import('./features/solutions/pages/solution-detail-placeholder/solution-detail-placeholder.component').then(
    (m) => m.SolutionDetailPlaceholderComponent,
  );

const loadLegalPageComponent = () =>
  import('./features/legal/legal-page.component').then((m) => m.LegalPageComponent);

export const routes: Routes = [
  {
    path: '',
    loadComponent: loadHomeComponent,
    data: { lang: 'en' },
    title: 'Niletronix | Queue, Parking & Security Systems in Egypt',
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
    path: 'ar',
    data: { lang: 'ar' },
    children: [
      {
        path: '',
        loadComponent: loadHomeComponent,
        title: 'نايل ترونكس | أنظمة إدارة الطوابير والمواقف والأمن في مصر',
      },
      {
        path: 'solutions',
        loadComponent: loadHomeComponent,
        title: 'حلولنا البرمجية — نايل ترونكس',
      },
      {
        path: 'solutions/:slug',
        loadComponent: loadSolutionDetailComponent,
        title: 'الحلول المؤسسية — نايل ترونكس',
      },
      {
        path: 'industries',
        loadComponent: loadHomeComponent,
        title: 'القطاعات التي نخدمها — نايل ترونكس',
      },
      {
        path: 'projects',
        loadComponent: loadHomeComponent,
        title: 'الأجهزة والأنظمة الميدانية — نايل ترونكس',
      },
      {
        path: 'about',
        loadComponent: loadHomeComponent,
        title: 'عملاؤنا — نايل ترونكس',
      },
      {
        path: 'contact',
        loadComponent: loadHomeComponent,
        title: 'تواصل معنا — نايل ترونكس',
      },
      {
        path: 'consultation',
        loadComponent: loadHomeComponent,
        title: 'اطلب استشارة — نايل ترونكس',
      },
      {
        path: 'privacy',
        loadComponent: loadLegalPageComponent,
        data: { doc: 'privacy' },
        title: 'سياسة الخصوصية — نايل ترونكس',
      },
      {
        path: 'terms',
        loadComponent: loadLegalPageComponent,
        data: { doc: 'terms' },
        title: 'الشروط والأحكام — نايل ترونكس',
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found — Niletronix',
  },
];
