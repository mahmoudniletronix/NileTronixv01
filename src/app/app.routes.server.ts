import { RenderMode, ServerRoute } from '@angular/ssr';
import { NEWS_ARTICLES } from './features/news/data/news-articles.data';
import { SOLUTIONS_CATALOG } from './features/solutions/data/solutions.data';

const getSolutionSlugs = async () =>
  SOLUTIONS_CATALOG.map((item) => ({ slug: item.slug }));

const getNewsSlugs = async () =>
  NEWS_ARTICLES.map((item) => ({ slug: item.slug }));

export const serverRoutes: ServerRoute[] = [
  {
    path: 'solutions/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getSolutionSlugs,
  },
  {
    path: 'ar/solutions/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getSolutionSlugs,
  },
  {
    path: 'news/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getNewsSlugs,
  },
  {
    path: 'ar/news/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getNewsSlugs,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
