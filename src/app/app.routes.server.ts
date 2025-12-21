import { RenderMode, ServerRoute } from '@angular/ssr';
import { getProductsId } from './core/utils/routes.util';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'productos/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const productsId = getProductsId();
      return productsId.map((id) => ({ id: id.toString() }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
