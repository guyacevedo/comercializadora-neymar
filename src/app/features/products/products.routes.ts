import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/products/products.component').then((m) => m.ProductsComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/products-detail/products-detail.component').then(
        (m) => m.ProductsDetailComponent,
      ),
  },
];
