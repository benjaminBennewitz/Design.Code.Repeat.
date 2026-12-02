/**
 * @file Routing der Studio-Website.
 * @description Lazy lädt alle Seiten und hält die kommerzielle Anwendung technisch unabhängig vom Portfolio.
 */

import { Routes } from '@angular/router';
import { environment } from '../environments/environment';
import { DE_SERVICES_CONTENT } from './core/data/studio-content/services.de';

/** Öffentliche Routen. */
export const routes: Routes = [
  {
    path: '', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/home-page/home-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.HomePageComponent,
      )
  },
  {
    path: 'leistungen', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/services-page/services-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.ServicesPageComponent,
      )
  },
  {
    path: 'leistungen/:slug',
    pathMatch: 'full',
    canMatch: [(_route, segments) => DE_SERVICES_CONTENT.services.some(service => service.slug === segments[1]?.path)],
    loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/service-detail-page/service-detail-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.ServiceDetailPageComponent,
      )
  },
  {
    path: 'referenzen', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/references-page/references-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.ReferencesPageComponent,
      )
  },
  {
    path: 'referenzen/intranet', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/intranet-case-page/intranet-case-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.IntranetCasePageComponent,
      )
  },
  {
    path: 'referenzen/design-archiv', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/design-archive-case-page/design-archive-case-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.DesignArchiveCasePageComponent,
      )
  },
  {
    path: 'studio', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/studio-page/studio-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.StudioPageComponent,
      )
  },
  {
    path: 'shop',
    data: { seoIndex: environment.shop.enabled },
    /** Lädt den Produktkatalog und dessen Unterseiten bei Bedarf. */
    loadChildren: () => import('./pages/shop/shop.routes').then(module => module.SHOP_ROUTES),
  },
  {
    path: 'website-check',
    loadComponent: () => import('./pages/website-audit-page/website-audit-page.component')
      .then(module => module.WebsiteAuditPageComponent),
  },
  {
    path: 'faq',
    loadComponent:
      /** Lädt die zentrale Fragenübersicht erst beim Aufruf ihrer eigenen Route. */
      () => import('./pages/faq-page/faq-page.component').then(
        /**
         * Wählt die exportierte FAQ-Komponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Fragenübersicht.
         */
        (module) => module.FaqPageComponent,
      ),
  },
  {
    path: 'kontakt', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/contact-page/contact-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.ContactPageComponent,
      )
  },
  {
    path: 'danke',
    data: { seoIndex: false },
    loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/thank-you-page/thank-you-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.ThankYouPageComponent,
      )
  },
  {
    path: 'impressum', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/legal-notice-page/legal-notice-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.LegalNoticePageComponent,
      )
  },
  {
    path: 'datenschutz', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/privacy-page/privacy-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.PrivacyPageComponent,
      )
  },
  {
    path: '**', loadComponent:
      /** Lädt die Seitenkomponente erst bei Aufruf der zugehörigen Route. */
      () => import('./pages/not-found-page/not-found-page.component').then(
        /**
         * Wählt die exportierte Seitenkomponente aus dem geladenen Modul.
         * @param module Geladenes Modul der Seitenkomponente.
         */
        (module) => module.NotFoundPageComponent,
      )
  },
];
