/** @file Regressionstests für die zentrale Shop-Freigabe. */
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { shopReleaseGuard } from './shop-release.guard';
import { SHOP_ROUTES } from './shop.routes';
import { environment } from '../../../environments/environment';

const originalRelease = environment.shop.enabled;

/** Prüft die Sperre unabhängig von der Darstellung der Kaufbuttons. */
describe('Shop-Freigabe', () => {
  beforeEach(() => {
    Reflect.set(environment.shop, 'enabled', false);
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => {
    Reflect.set(environment.shop, 'enabled', originalRelease);
    TestBed.resetTestingModule();
  });

  it('leitet gesperrte Direktaufrufe zum Katalog um', () => {
    const result = TestBed.runInInjectionContext(() => shopReleaseGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));
    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/shop');
  });

  it('lässt freigegebene Routen zu', () => {
    Reflect.set(environment.shop, 'enabled', true);
    expect(TestBed.runInInjectionContext(() => shopReleaseGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot))).toBe(true);
  });

  it('schützt Bestellungen und die noch nicht freigegebenen Shop-Rechtsseiten', () => {
    for (const path of ['checkout/:slug', 'order/:slug', 'agb', 'widerrufsbelehrung', 'widerruf']) {
      expect(SHOP_ROUTES.find(route => route.path === path)?.canActivate).toContain(shopReleaseGuard);
    }
  });

  it('lässt Katalog, Produktdetails und Produktsupport in der Vorschau erreichbar', () => {
    for (const path of ['', 'product/:slug', 'support']) {
      const route = SHOP_ROUTES.find(entry => entry.path === path);
      expect(route).toBeDefined();
      expect(route?.canActivate).toBeUndefined();
    }
  });
});
