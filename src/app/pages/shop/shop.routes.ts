/** @file Lazy-geladene Seiten des DCR//TOOLS Shops. */

import { Routes } from '@angular/router';
import { shopReleaseGuard } from './shop-release.guard';

/** Katalog, Produktdetails und Vorschau des Gastkaufs. */
export const SHOP_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./shop-catalog.component').then(module => module.ShopCatalogComponent),
  },
  {
    path: 'product/:slug',
    loadComponent: () => import('./shop-product.component').then(module => module.ShopProductComponent),
  },
  {
    path: 'checkout/:slug',
    canActivate: [shopReleaseGuard],
    loadComponent: () => import('./shop-checkout.component').then(module => module.ShopCheckoutComponent),
  },
  {
    path: 'order/:slug',
    canActivate: [shopReleaseGuard],
    loadComponent: () => import('./shop-order.component').then(module => module.ShopOrderComponent),
  },
  {
    path: 'support',
    canActivate: [shopReleaseGuard],
    loadComponent: () => import('./shop-support.component').then(module => module.ShopSupportComponent),
  },
  {
    path: 'agb',
    canActivate: [shopReleaseGuard],
    data: { kind: 'terms' },
    loadComponent: () => import('./shop-legal.component').then(module => module.ShopLegalComponent),
  },
  {
    path: 'widerrufsbelehrung',
    canActivate: [shopReleaseGuard],
    data: { kind: 'notice' },
    loadComponent: () => import('./shop-legal.component').then(module => module.ShopLegalComponent),
  },
  {
    path: 'widerruf',
    canActivate: [shopReleaseGuard],
    loadComponent: () => import('./shop-withdrawal.component').then(module => module.ShopWithdrawalComponent),
  },
  {
    path: '**',
    loadComponent: () => import('../not-found-page/not-found-page.component').then(module => module.NotFoundPageComponent),
  },
];
