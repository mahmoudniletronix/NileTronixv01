import { RenderMode, ServerRoute } from '@angular/ssr';
import { SOLUTIONS_CATALOG } from './features/solutions/data/solutions.data';

const getSolutionSlugs = async () =>
  SOLUTIONS_CATALOG.map((item) => ({ slug: item.slug }));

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
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
