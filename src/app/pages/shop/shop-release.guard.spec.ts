/** @file Regressionstests für die zentrale Shop-Freigabe. */
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { shopReleaseGuard } from './shop-release.guard';
import { SHOP_ROUTES } from './shop.routes';

const release = vi.hoisted(() => ({ enabled: false }));
vi.mock('../../../environments/environment', () => ({ environment: { shop: release } }));

/** Prüft die Sperre unabhängig von der Darstellung der Kaufbuttons. */
describe('Shop-Freigabe', () => {
  beforeEach(() => {
    release.enabled = false;
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => TestBed.resetTestingModule());

  it('leitet gesperrte Direktaufrufe zum Katalog um', () => {
    const result = TestBed.runInInjectionContext(() => shopReleaseGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));
    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/shop');
  });

  it('lässt freigegebene Routen zu', () => {
    release.enabled = true;
    expect(TestBed.runInInjectionContext(() => shopReleaseGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot))).toBe(true);
  });

  it('schützt Bestellungen, Support und die noch nicht freigegebenen Shop-Rechtsseiten', () => {
    for (const path of ['checkout/:slug', 'order/:slug', 'support', 'agb', 'widerrufsbelehrung', 'widerruf']) {
      expect(SHOP_ROUTES.find(route => route.path === path)?.canActivate).toContain(shopReleaseGuard);
    }
  });

  it('lässt Katalog und Produktdetails in der Vorschau erreichbar', () => {
    for (const path of ['', 'product/:slug']) {
      const route = SHOP_ROUTES.find(entry => entry.path === path);
      expect(route).toBeDefined();
      expect(route?.canActivate).toBeUndefined();
    }
  });
});
