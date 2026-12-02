/**
 * @file Production-Environment der Studio-Website.
 * @description Enthält die öffentliche Produktionsdomain und den same-origin API-Pfad.
 */

export const environment = {
  production: true,
  siteUrl: 'https://design-code-repeat.de',
  apiBaseUrl: '/api',
  /** Freigabe erst nach vollständiger Integration der Shop-API und Zahlungsabwicklung. */
  shop: { enabled: false },
  auditDemoMode: false,
  robots: 'index, follow',
} as const;
